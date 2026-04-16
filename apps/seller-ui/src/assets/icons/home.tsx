import React from "react";


interface HomeIconProps {
  fill: string;
}

const HomeIcon = ({ fill }: HomeIconProps) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"

      className="nextui-c-PJLV nextui-c-PJLV-ibxboXQ-css"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"

        d="M3 13H11V21H3V13ZM3 3H11V11H3V3ZM13 13H21V21H13V13ZM13 3H21V11H13V3ZM5 15H9V19H5V15ZM5 5H9V9H5V5ZM15 15H19V19H15V15ZM15 5H19V9H15V5Z"
        fill={fill}
      />
    </svg>
  );
};

export default HomeIcon;
