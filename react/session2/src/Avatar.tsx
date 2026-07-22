// Avatar component is responsible only for displaying the profile picture.

interface AvatarProps {
  name: string;
}

function Avatar({ name }: AvatarProps) {
  return (
    <img
      src={`https://i.pravatar.cc/50?u=${name}`}
      alt={name}
      style={{
        width: 50,
        height: 50,
        borderRadius: "50%",
      }}
    />
  );
}

export default Avatar;