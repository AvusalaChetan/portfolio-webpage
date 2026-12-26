const ProfilePic = ({className}:{className?:string}) => {
  return (
    <div className={`mx-auto size-24 aspect-square lg:size-36 ${className}`}>
      <img
        src="/img/profile/p1.png"
        alt="Avusala Chetan"
        className="h-full w-full rounded-full object-cover ring-1 ring-(--border)"
      />
    </div>
  );
};

export default ProfilePic;
