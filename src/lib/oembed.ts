export interface AttachmentMeta {
  name: string;
  url: string;
  type: string;
  size?: number;
}

export interface OEmbedResult {
  url: string;
  html?: string;
  title?: string;
  thumbnail?: string;
  provider?: string;
  type: "video" | "rich" | "link";
}

function getYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

function getVimeoId(url: string): string | null {
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match?.[1] ?? null;
}

export async function fetchOEmbed(url: string): Promise<OEmbedResult> {
  const youtubeId = getYouTubeId(url);
  if (youtubeId) {
    return {
      url,
      type: "video",
      provider: "youtube",
      title: "YouTube Video",
      thumbnail: `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
      html: `<iframe src="https://www.youtube.com/embed/${youtubeId}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`,
    };
  }

  const vimeoId = getVimeoId(url);
  if (vimeoId) {
    try {
      const res = await fetch(
        `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`
      );
      if (res.ok) {
        const data = await res.json();
        return {
          url,
          type: "video",
          provider: "vimeo",
          title: data.title,
          thumbnail: data.thumbnail_url,
          html: data.html,
        };
      }
    } catch {
      // fall through
    }
    return {
      url,
      type: "video",
      provider: "vimeo",
      html: `<iframe src="https://player.vimeo.com/video/${vimeoId}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`,
    };
  }

  if (url.includes("twitter.com") || url.includes("x.com")) {
    return {
      url,
      type: "rich",
      provider: "twitter",
      html: `<blockquote class="twitter-tweet"><a href="${url}">View on X</a></blockquote>`,
    };
  }

  return {
    url,
    type: "link",
    provider: "link",
    title: url,
    html: `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`,
  };
}

export function getVideoThumbnail(url: string): string | null {
  const youtubeId = getYouTubeId(url);
  if (youtubeId) return `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
  return null;
}

export function isVideoUrl(url: string): boolean {
  return getYouTubeId(url) !== null || getVimeoId(url) !== null;
}
