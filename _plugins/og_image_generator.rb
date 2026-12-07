require "fileutils"
require "json"
require "open3"
require "tempfile"

module Tornikeo
  class OgImageGenerator < Jekyll::Generator
    safe true
    priority :low

    IMAGE_DIRECTORY = "/assets/img/og".freeze
    MAX_SNIPPET_LENGTH = 150

    def generate(site)
      site.posts.docs.each do |post|
        if post.data["share_card"]
          post.data["og_image"] = absolute_url(site, post.data["share_card"])
          next
        end
        image_path = "#{IMAGE_DIRECTORY}/#{post.data.fetch("slug")}.png?v=2"
        post.data["og_image"] = absolute_url(site, image_path)
        post.data["og_image_alt"] = "A preview of #{post.data.fetch("title", "this article")}"
        post.data["og_description"] = excerpt_for(post)
      end
    end

    private

    def absolute_url(site, path)
      site_url = site.config.fetch("url", "").to_s.sub(%r{/$}, "")
      baseurl = site.config.fetch("baseurl", "").to_s
      "#{site_url}#{baseurl}#{path}"
    end

    def excerpt_for(post)
      description = clean_text(post.data.fetch("description", ""))
      return truncate(description) if description.length >= 40

      paragraphs = post.content
        .to_s
        .gsub(/```.*?```/m, " ")
        .gsub(/\$\$.*?\$\$/m, " ")
        .split(/\n\s*\n/)

      paragraph = paragraphs
        .map { |candidate| clean_text(candidate) }
        .find { |candidate| candidate.length >= 60 }

      fallback = description.empty? ? site_fallback(post) : description
      truncate(paragraph || fallback)
    end

    def site_fallback(post)
      "Read #{post.data.fetch("title", "this article")} on tornikeo.com."
    end

    def clean_text(value)
      value
        .to_s
        .gsub(/!\[[^\]]*\]\([^)]*\)/, " ")
        .gsub(/\[([^\]]+)\]\([^)]*\)/, "\\1")
        .gsub(/<[^>]+>/, " ")
        .gsub(/\{%.*?%\}/m, " ")
        .gsub(/\{\{.*?\}\}/m, " ")
        .gsub(/^\s{0,3}\#{1,6}\s+/, "")
        .gsub(/^\s*(?:[-*+] |\d+[.)] )/, "")
        .gsub(/[*_`>#~]/, "")
        .gsub(/\s+/, " ")
        .strip
    end

    def truncate(value)
      return value if value.length <= MAX_SNIPPET_LENGTH

      shortened = value[0, MAX_SNIPPET_LENGTH + 1]
      shortened = shortened.rpartition(" ").first
      "#{shortened}…"
    end
  end

  class OgImageRenderer
    IMAGE_EXTENSIONS = %w[.jpg .jpeg .png .webp].freeze

    def self.render_all(site)
      output_directory = File.join(site.dest, "assets", "img", "og")
      FileUtils.mkdir_p(output_directory)

      items = site.posts.docs.each_with_object([]) do |post, acc|
        next if post.data["share_card"]

        hero_path = resolve_hero_image(site, post)
        acc << {
          slug: post.data.fetch("slug"),
          title: post.data.fetch("title", "Untitled").to_s,
          description: post.data.fetch("og_description", "").to_s,
          date: post.date.strftime("%B %-d, %Y"),
          hero_image: hero_path,
          hero_landscape: hero_path ? landscape_image?(hero_path) : false,
          output: File.join(output_directory, "#{post.data.fetch("slug")}.png"),
        }
      end

      return if items.empty?

      script_path = File.join(site.source, "ui", "scripts", "render-og-images.mjs")
      Tempfile.create(["og-manifest", ".json"]) do |file|
        file.write(JSON.pretty_generate(site_source: site.source, items: items))
        file.flush

        _stdout, stderr, status = Open3.capture3("node", script_path, file.path)
        return if status.success?

        raise Jekyll::Errors::FatalException, "Could not render OG images: #{stderr.strip}"
      end
    end

    def self.resolve_hero_image(site, post)
      explicit = post.data["og_photo"]
      if explicit && !explicit.to_s.empty?
        candidate = File.join(site.source, explicit.to_s.sub(%r{^/}, ""))
        return candidate if File.file?(candidate)
      end

      html = post.output.to_s
      html.scan(/<img[^>]+src=["']([^"']+)["']/i).each do |match|
        src = match.first.to_s
        next if src.start_with?("http://", "https://", "data:")
        next if src.include?("/assets/img/og/")

        rel = src.sub(%r{^/}, "").split("?").first
        ext = File.extname(rel).downcase
        next unless IMAGE_EXTENSIONS.include?(ext)

        candidate = File.join(site.source, rel)
        return candidate if File.file?(candidate)
      end

      nil
    end

    def self.landscape_image?(path)
      stdout, _stderr, status = Open3.capture3("identify", "-format", "%w %h", path)
      return false unless status.success?

      w, h = stdout.strip.split.map(&:to_i)
      w > 0 && h > 0 && w >= (h * 1.15)
    end
  end
end

Jekyll::Hooks.register :site, :post_write do |site|
  Tornikeo::OgImageRenderer.render_all(site)
end
