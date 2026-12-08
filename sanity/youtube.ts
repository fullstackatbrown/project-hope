// Finds the video ID in any of the usual YouTube links: watch, share, embed, Shorts and live
export function getYouTubeId(link: string) {
  return link.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)?.[1];
}
