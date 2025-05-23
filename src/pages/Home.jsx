
import "react-responsive-carousel/lib/styles/carousel.min.css";

import Slider from "../components/Slider";
import FeatureGroup from "../components/FeatureGroup";
import Section1 from "../components/Section1";
import Section2 from "../components/Section2";


const Home = () => {

  return (
    <div>
    
      <Slider />
      {/* Featured Groups */}
     <FeatureGroup></FeatureGroup>

      <Section1 />
      <Section2 />

     
    </div>
  );
};

export default Home;
