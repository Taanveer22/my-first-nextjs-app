import Image from "next/image";
import product5 from "../../assets/product-5.jpg";
export const metadata = {
  title: "Contact",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, accusantium",
};

const ContactPage = () => {
  return (
    <>
      <h1 className="text-center text-2xl mt-4">Intenal Image</h1>
      <div className="flex gap-6 m-12">
        <Image
          src="/product-3.jpg"
          alt="product"
          width={500}
          height={500}
        ></Image>
        <Image src={product5} alt="product" width={600} height={400}></Image>
      </div>
      <h1 className="text-center text-2xl">External Image</h1>
      <div className="flex justify-center items-center">
        <Image
          src={`https://i.ibb.co.com/cS6JjV6w/5.png`}
          alt="coffee"
          width={300}
          height={200}
          unoptimized
        ></Image>
      </div>
    </>
  );
};

export default ContactPage;
