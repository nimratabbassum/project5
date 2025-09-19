import Image from "next/image"

const ContactPage = () => {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-3xl font-bold text-pink-600">Contact Us</h1>
      <p>Aap humse rabta karna chahte hain? Neeche details di gai hain:</p>

      <div className="flex justify-center">
        <Image
          src="/flower.jpg"   // public/contact.jpg
          alt="Contact"
          width={500}
          height={300}
          className="rounded-lg shadow-md"
        />
      </div>

      <div className="bg-white shadow rounded p-6 inline-block text-left space-y-2 mt-4">
        <p><strong>Email:</strong> info@mywebsite.com</p>
        <p><strong>Phone:</strong> +92-300-1234567</p>
        <p><strong>Address:</strong> Lahore, Pakistan</p>
      </div>
    </section>
  )
}

export default ContactPage
