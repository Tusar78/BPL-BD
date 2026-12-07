import { buttonBg, ctaBg } from "../../assets/Images";

const CTA = () => {
  return (
    <div className="CTA absolute -top-48 w-full">
      <div className="global-padding">
        <div className="container-regular">
          <div className="cta_content">
            <div className="border border-white p-6 bg-white/15 rounded-3xl">
              <div className="relative border border-bpl/10 px-10 py-[88px] flex justify-center items-center text-center rounded-3xl overflow-hidden">
                <div className="relative z-10 ">
                  <h2 className="text-h2 font-bold">
                    Subscribe to our Newsletter
                  </h2>
                  <p className="mt-4 mb-6 font-inter text-large font-medium text-bpl/70">
                    Get the latest updates and news right in your inbox!
                  </p>
                  <form
                    action="#"
                    className="flex items-center gap-4 justify-center"
                  >
                    <input
                      className="border border-bpl/15 h-14 px-7 py-4 rounded-xl placeholder:text-regular placeholder:text-bpl/40 focus-visible:outline-none"
                      type="email"
                      placeholder="Enter your email"
                      required
                      pattern="[^@\s]+@[^@\s]+\.[^@\s]{2,}"
                    />
                    <input
                      type="submit"
                      className="h-14 px-[30px] py-4 text-regular font-bold rounded-xl cursor-pointer shadow-[inset_4px_4px_20px_0_rgba(19,19,19,0.20)]"
                      style={{ background: `url(${buttonBg})` }}
                      value="Subscribe"
                    />
                  </form>
                </div>

                <img
                  className="absolute top-0 left-0 w-full h-full object-cover"
                  src={ctaBg}
                  alt="CTA BG Image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA;
