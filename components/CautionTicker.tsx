export default function CautionTicker() {
  const text =
    "Heritage Foods Limited. Since it’s incorporation (i.e. 05/06/1992) is not accepting any type of deposits from the public, if anybody is asking any type of deposits in the name of Heritage Foods Limited. Don't believe such false assurance.";

  return (
    <div className="heritage-marquee-wrap w-full bg-[#f7f7f7] py-2.5 overflow-hidden border-b border-gray-200">
      <div className="heritage-marquee-track text-[14px] md:text-[15px] font-bold">
        <p className="whitespace-nowrap pr-24 text-[#008000]">
          <span className="text-[#FF0000] mr-1.5">CAUTION:</span>
          {text}
        </p>
        <p className="whitespace-nowrap pr-24 text-[#008000]" aria-hidden="true">
          <span className="text-[#FF0000] mr-1.5">CAUTION:</span>
          {text}
        </p>
      </div>
    </div>
  );
}
