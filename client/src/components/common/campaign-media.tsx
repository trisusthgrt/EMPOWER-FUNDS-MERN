import { isVideoUrl } from "../../lib/media";

function CampaignMedia({
  src,
  alt,
  className,
  controls = false,
}: {
  src: string;
  alt: string;
  className?: string;
  controls?: boolean;
}) {
  if (isVideoUrl(src)) {
    return (
      <video
        src={src}
        className={className}
        controls={controls}
        muted={!controls}
        playsInline
        preload="metadata"
      />
    );
  }

  return <img src={src} alt={alt} className={className} />;
}

export default CampaignMedia;
