import { Roboto } from "next/font/google";
const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin", "greek"],
});

export const metadata = {
  title: "About",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, accusantium",
};

const AboutPage = () => {
  return (
    <div className={roboto.className}>
      <h1>AboutPage</h1>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error fugiat
        accusantium exercitationem deserunt eaque quae iste optio amet
        laboriosam officia!
      </p>
    </div>
  );
};

export default AboutPage;
