import { testimonials } from "../constants";
import TitleHeader from "../components/TitleHeader";
import GlowCard from "../components/GlowCard";
const Testimonials = () => {
  return (
    <section id="testimonials" className="flex-center section-padding pb-20 md:pb-40">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Что о нас говорят"
          
        />
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-16 gap-6">
          {testimonials.map((testimonial, index) => (
            <GlowCard card={testimonial} key={index} index={index} className="h-full">
              <div className="flex items-center gap-3">
                <div>
                  <img src={testimonial.imgPath} alt="" />
                </div>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-white-50">{testimonial.mentions}</p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
