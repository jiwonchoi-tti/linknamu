import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

const profile = {
  name: "라떼띠",
  bio: "라떼 언니의 낭낭한 일상",
  imageSrc: "/channels4_profile.jpg",
};

const links = [
  { title: "블로그", url: "https://blog.naver.com/lattetti" },
  { title: "유튜브", url: "https://youtube.com/@lattetti?si=X5j82TaHobl1gvat" },
  // TODO: 실제 LinkedIn 주소로 교체 (현재는 보여주기용 더미 값)
  { title: "LinkedIn", url: "https://www.linkedin.com/in/example" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-12 sm:py-16">
      <ProfileHeader name={profile.name} bio={profile.bio} imageSrc={profile.imageSrc} />
      <ul className="mt-8 flex w-full flex-col gap-4">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
