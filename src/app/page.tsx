import Image from "next/image"

const HomePage = () => {
  return (
    <section className="text-center space-y-4">
      <h1 className="text-4xl font-bold text-pink-600">Welcome</h1>
      <p className="text-lg">Ye simple website hai jisme Home, About aur Contact pages hain.</p>

      <div className="flex justify-center">
        <Image
          src="/flower.jpg"   // public/home.jpg
          alt="Home Banner"
          width={600}
          height={350}
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  )
}

export default HomePage
