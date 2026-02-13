function VideoItem({ width, height, url, title }) {
  return (
    <iframe
      allow="accelerometer; encrypted-media; autoplay; fullscreen;"
      allowFullScreen
      className="flex-1 min-w-0"
      frameBorder="0"
      height={height}
      src={url}
      title={title}
      width={width}
    ></iframe>
  );
}

export default VideoItem;
