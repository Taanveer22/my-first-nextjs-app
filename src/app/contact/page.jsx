import Image from "next/image";
import product5 from "../../assets/product-5.jpeg";

export const metadata = {
  title: "Contact",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, accusantium",
};

const ContactPage = () => {
  return (
    <>
      {/* internal */}
      <h1 className="text-center text-2xl my-4">Intenal Image</h1>
      <div className="flex justify-center items-center">
        <div className="flex gap-6">
          <Image
            src="/product-3.jpeg"
            alt="product"
            width={370}
            height={247}
            loading="eager"
          ></Image>
          <Image src={product5} alt="product" width={370} height={247}></Image>
        </div>
      </div>

      {/* external */}
      <h1 className="text-center text-2xl my-4">External Image</h1>
      <div className="flex justify-center items-center">
        <Image
          src={`https://i.ibb.co.com/cS6JjV6w/5.png`}
          alt="coffee"
          width={300}
          height={200}
          loading="eager"
          unoptimized
        ></Image>
      </div>
    </>
  );
};

export default ContactPage;
