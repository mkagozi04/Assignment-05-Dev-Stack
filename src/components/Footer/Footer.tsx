import footerLogo from "../../assets/logo-text.png";
const Footer = () => {
  return (
    <div>
      <div className="lg:flex justify-between items-center max-w-7xl mx-auto py-10">
        <div className="space-y-4 text-center">
          <img className="mx-auto lg:mx-0" src={footerLogo} alt="" />
          <p className="text-gray-500">
            Curated tools, technologies, and resources for developers building
            modern software.
          </p>
          <div className="flex gap-3 justify-center lg:justify-normal">
            <span>GitHub</span>
            <span>Twitter</span>
            <span>Linkedin</span>
          </div>
        </div>
        <div className="lg:block hidden">
          <p className="font-semibold">PRODUCT</p>
          <div className="pt-4 text-gray-500 space-y-2">
            <p>Home</p>
            <p>Technologies</p>
            <p>Projects</p>
          </div>
        </div>
        <div className="lg:block hidden">
          <p className="font-semibold">COMPANY</p>
          <div className="pt-4 text-gray-500 space-y-2">
            <p>About</p>
            <p>Contact</p>
            <p>Careers</p>
          </div>
        </div>
        <div className="lg:block hidden">
          <p className="font-semibold">LEGAL</p>
          <div className="pt-4 text-gray-500 space-y-2">
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
          </div>
        </div>
      </div>

      <div className="border-t-2 border-t-gray-200 max-w-7xl mx-auto py-8 flex justify-between text-gray-500">
        <div>
          <p>© 2026 Dev Stack. All rights reserved.</p>
        </div>
        <div className="flex gap-3">
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
