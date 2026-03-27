const ImageCard = ({ image }) => {
  return (
    <div>
      <img
        src={image.urls.small}
        alt={image.alt_description}
        style={{ width: "100%", borderRadius: "8px" }}
      />
    </div>
  );
};

export default ImageCard;