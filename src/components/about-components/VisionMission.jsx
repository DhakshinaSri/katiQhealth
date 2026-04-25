export default function VisionMission() {
  return (
    <section className="w-full px-6 md:px-20 lg:px-32 pt-15 pb-10">
      <div className="flex flex-col md:flex-row gap-12">

        {/* Mission */}
        <div className="flex-1">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight pb-6">
            Our
            <span className="text-[#007682]"> Mission</span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg text-justify">
            To support healthcare providers with accurate, efficient, and reliable operational 
            services that enhance clinical productivity and financial performance while 
            maintaining the highest standards of quality and integrity.
          </p>
        </div>

        {/* Vision */}
        <div className="flex-1">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight pb-6">
            Our
            <span className="text-[#007682]"> Vision</span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg text-justify">
            To be recognized as a trusted global partner in healthcare operations, delivering 
            innovative and scalable solutions that seamlessly integrate human expertise with 
            intelligent systems.
          </p>
        </div>
      </div>
    </section>
  );
}