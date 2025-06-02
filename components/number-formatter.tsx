const NumberFormatter = ({
  value,
  onlyNumber,
  isPercentage,
  prefix = "",
  className = "",
}: {
  value: number | undefined | null;
  onlyNumber?: boolean;
  isPercentage?: boolean;
  prefix?: string;
  className?: string;
}) => {
  const amount = value ?? 0;
  const style =
    amount >= 0 ? undefined : { color: "red" };

  if (!value) return <div>-</div>;

  if (onlyNumber) {
    return (
      <div className={className} style={style}>
        {prefix}{Math.round(amount).toLocaleString()}
        {isPercentage && <span>%</span>}
      </div>
    );
  }

  return (
    <div className={className} style={style}>
      {prefix}{Math.round(amount).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
      {isPercentage && <span>%</span>}
    </div>
  );
};

export default NumberFormatter;
