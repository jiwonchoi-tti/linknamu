type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc?: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-neutral-300 bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 sm:h-28 sm:w-28">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageSrc} alt={`${name} 프로필 사진`} className="h-full w-full object-cover" />
        ) : (
          <span
            aria-label={`${name} 프로필 사진`}
            className="flex h-full w-full items-center justify-center text-3xl font-bold text-neutral-500 dark:text-neutral-400"
          >
            {name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-4 text-xl font-bold sm:text-2xl">{name}</h1>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">{bio}</p>
    </header>
  );
}
