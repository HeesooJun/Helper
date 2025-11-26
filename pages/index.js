import Seo from "../components/Seo";
import BackgroundImage from "../components/BackgroundImage";
import HeroLeft from "@/components/common/HeroLeft";
import HeroRight from "@/components/common/HeroRight";
import HeroLeft2 from "@/components/common/HeroLeft2";

export default function Home({ results }) {
  return (
    <>
      <BackgroundImage>
      </BackgroundImage>
      <Seo title="Home" />
      <h2 className="text-center text-slate-800 text-6xl font-bold mt-20">How to use</h2>
      <HeroLeft></HeroLeft>
      <HeroRight></HeroRight>
      <HeroLeft2></HeroLeft2>
    </>
  );
}
