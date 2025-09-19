import Image from "next/image"

const AboutPage = () => {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-3xl font-bold text-pink-600">About Us</h1>
      <p>
        Ye About page hai jahan aap apne business, mission ya introduction likh
        sakte hain.
      </p>

      <div className="flex justify-center">
        <Image
          src="/flower.jpg"   // public/about.jpg
          alt="About"
          width={500}
          height={300}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  )
}

export default AboutPage
