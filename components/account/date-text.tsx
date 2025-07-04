// components/FormattedDate.tsx
import React from "react";
import moment from "moment";

type FormattedDateProps = {
  dateString: string;
  format?: string; // optional override for format
};

const FormattedDate: React.FC<FormattedDateProps> = ({
  dateString,
  format = "MMM DD, YYYY HH:mm:ss",
}) => {
  if (!dateString) return '-';
  const isValidDate = moment(dateString).isValid();
  const formatted = isValidDate
    ? moment(dateString).format(format)
    : "Invalid Date";

  return <span>{formatted}</span>;
};

export default FormattedDate;
