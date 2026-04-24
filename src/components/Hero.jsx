const HERO_VIDEOS = {
  single:
    "https://cdn.shopify.com/videos/c/o/v/452bedba47694a96a7e5684c79a0eeb3.mp4",
  couple:
    "https://cdn.shopify.com/videos/c/o/v/c102dc6ee2be49fc9935403b43e413bb.mp4",
};

export default function Hero({ mode }) {
  return (
    <section className="hero" aria-label={`${mode} mode banner`}>
      <div className="hero__video-stage">
        <div
          aria-hidden={mode !== "single"}
          className={`hero__video-layer ${
            mode === "single" ? "is-active" : ""
          }`}
        >
          <video autoPlay loop muted playsInline className="hero__video">
            <source src={HERO_VIDEOS.single} type="video/mp4" />
          </video>
        </div>

        <div
          aria-hidden={mode !== "couple"}
          className={`hero__video-layer ${
            mode === "couple" ? "is-active" : ""
          }`}
        >
          <video autoPlay loop muted playsInline className="hero__video">
            <source src={HERO_VIDEOS.couple} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
