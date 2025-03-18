import React from "react";
import LogOutButton from "../logout-button"

export default function CardHeader({
  title,
  action,
} : {
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <span>{title}</span>
      {action}
      <LogOutButton />
    </div>
  )
}