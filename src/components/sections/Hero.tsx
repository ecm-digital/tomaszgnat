
const Hero = () => {
  return (
    <section id="hero" className="hero-section pt-24 min-h-screen flex items-center bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col-reverse md:flex-row items-center">
          <div className="md:w-1/2 mt-10 md:mt-0">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">Product Designer & Discovery Consultant</h1>
            <h2 className="text-xl md:text-2xl text-gray-600 mb-6">Transformuję złożone wyzwania w intuicyjne rozwiązania cyfrowe</h2>
            <p className="text-lg text-gray-700 mb-8">Pomagam firmom i przedsiębiorcom poprawiać doświadczenia użytkowników z ich produktami, optymalizując procesy i koszty w celu zwiększenia zyskowności.</p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#projekty" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300 text-center">Zobacz projekty</a>
              <a href="#kontakt" className="bg-white hover:bg-gray-100 text-blue-600 border border-blue-600 font-medium py-3 px-6 rounded-lg transition duration-300 text-center">Skontaktuj się</a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src="https://static.wixstatic.com/media/9522e3_6585eacfd13a42c6863ffc5644ae351a~mv2.jpg" alt="Tomasz Gnat" className="rounded-full w-48 h-48 md:w-64 md:h-64 object-cover shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
