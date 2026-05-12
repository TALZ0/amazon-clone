import { Link } from "react-router-dom";

const ItemGroup = ({ title, tiles = [], seeMoreTo, seeMoreText = "See more" }) => {
  return (
    <section className="home-card item-group-card">
      <h3 className="item-group-card__title">{title}</h3>
      <div className="item-group__grid">
        {tiles.map((tile, index) => (
          <Link key={`${tile.to}-${index}`} to={tile.to} className="item-group__tile">
            <span className="item-group__img-wrap">
              <img src={tile.image} alt="" />
            </span>
            <span className="item-group__label">{tile.label}</span>
          </Link>
        ))}
      </div>
      {seeMoreTo ? (
        <Link to={seeMoreTo} className="item-group__see-more">
          {seeMoreText}
        </Link>
      ) : null}
    </section>
  );
};

export default ItemGroup;
