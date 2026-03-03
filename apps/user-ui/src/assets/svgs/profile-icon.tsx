import React from "react";

type ProfileIconProps = {
  name: string;
  size?: number;
  backgroundColor?: string;
};

const ProfileIcon: React.FC<ProfileIconProps> = ({
  name,
  size = 40,
  backgroundColor = "#4F46E5",
}) => {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: "bold",
        fontSize: size / 2.5,
      }}
    >
      {initials}
    </div>
  );
};

export default ProfileIcon;
