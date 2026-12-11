function StarRating({ value, onChange }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <span className="stars">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          className={star <= Math.round(value) ? "star filled" : "star"}
          onClick={() => onChange && onChange(star)}
          disabled={!onChange}
        >
          ★
        </button>
      ))}
    </span>
  );
}

export default StarRating;
