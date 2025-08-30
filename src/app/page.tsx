import H2Victor from "./components/H2Victor";
import H3_80K from "./components/H3_80K";
import H3_K from "./components/H3_K";
import H3_kk from "./components/H3_kk";
import ImgBkg from "./components/ImgBkg";
import ImgVictor from "./components/ImgVictor";
import P1 from "./components/P1";
import P_follow from "./components/P_follow";
import P_likes from "./components/P_likes";
import P_photo from "./components/P_photo";


export default function page() {
  return (
    <main className="flex justify-center items-center min-h-screen bg-cyan-400">
        <div className="bg-white w-[350px] rounded-[15px] overflow-hidden text-center shadow-md">

    <div >
      <ImgBkg src="bg-pattern-card.svg" alt="background"
      className="w-full block" />
    </div>
    <div className="">
      <ImgVictor src="image-victor copy.jpg" alt="profile" className=" w-[100px] h-[100px] rounded-full border-[5px] border-white mt-[-50px] mx-auto"/>
      <H2Victor className="text-[20px] mt-[10px] mb-[5px] text-gray-800 font-bold">Victor Crest <span className="font-normal text-gray-500 text-[18px] ml-[5px]">26</span></H2Victor>
      <P1 className="text-[14px] text-gray-500 mb-[20px]">London</P1>
    </div>
    <div className=" flex justify-around border-t border-gray-300 py-[20px]">
      <div>
        <H3_K className="text-gray-800 text-[18px] font-bold">80K</H3_K>
        <P_follow className="text-[12px] text-gray-500 tracking-wide">Followers</P_follow>
      </div>
      <div>
        <H3_80K className="text-gray-800 text-[18px] font-bold">803K</H3_80K>
        <P_likes className="text-[12px] text-gray-500 tracking-wide">Likes</P_likes>
      </div>
      <div>
        <H3_kk className="text-gray-800 text-[18px] font-bold">1.4K</H3_kk>
        <P_photo className="text-[12px] text-gray-500 tracking-wide">Photos</P_photo>
      </div>
    </div>
  </div>
    </main>
  )
}