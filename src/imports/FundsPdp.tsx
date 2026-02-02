import svgPaths from "./svg-209d50d5lz";
import imgImage132 from "figma:asset/60977878ae0074b644d5954509a4ee76303e56b4.png";
import imgImage138 from "figma:asset/07f11390d5a0e6613f778cf13266e1b0ced431e1.png";
import imgAvatar from "figma:asset/59bfba4547fffd860f08dd8186f25dca3cc6bed1.png";

function CaretRight() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="CaretRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="CaretRight">
          <path d={svgPaths.p148d6d00} fill="var(--fill-0, #9EA4AD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function CaretRight1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="CaretRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="CaretRight">
          <path d={svgPaths.p148d6d00} fill="var(--fill-0, #9EA4AD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Breadcrumbs() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Breadcrumbs">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6d737e] text-[13px] whitespace-nowrap">
        <p className="leading-[18px]">Assets</p>
      </div>
      <CaretRight />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6d737e] text-[13px] whitespace-nowrap">
        <p className="leading-[18px]">Funds</p>
      </div>
      <CaretRight1 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#212935] text-[13px] whitespace-nowrap">
        <p className="leading-[18px]">BENJI</p>
      </div>
    </div>
  );
}

function TitleSupportingText() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start py-[8px] relative shrink-0 w-full" data-name="Title + Supporting Text">
      <Breadcrumbs />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[30px] relative shrink-0 text-[#212935] text-[22px] tracking-[-0.25px]">BENJI</p>
    </div>
  );
}

function IconTitle() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Icon + Title">
      <Frame11 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#6d737e] text-[13px]">Tokenized Money Market Fund</p>
      <IconTitle />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[16px] items-center py-[8px] relative shrink-0 w-full">
      <div className="relative rounded-[320px] shrink-0 size-[80px]" data-name="image 132">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[320px] size-full" src={imgImage132} />
      </div>
      <Frame10 />
    </div>
  );
}

function IconTitle1() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="Icon+Title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#131925] text-[13px]">Yield</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <IconTitle1 />
    </div>
  );
}

function TabDark() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center px-[12px] py-[8px] relative rounded-[320px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.06)] shrink-0" data-name="tab dark">
      <Container1 />
    </div>
  );
}

function IconTitle2() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="Icon+Title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#3a424e] text-[13px]">Price</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <IconTitle2 />
    </div>
  );
}

function TabDark1() {
  return (
    <div className="bg-[rgba(236,237,239,0)] content-stretch flex items-center justify-center px-[12px] py-[8px] relative rounded-[320px] shrink-0" data-name="tab dark">
      <Container2 />
    </div>
  );
}

function ToggleTab() {
  return (
    <div className="bg-[rgba(177,187,200,0.6)] relative rounded-[320px] shrink-0 w-full" data-name="toggle-tab">
      <div aria-hidden="true" className="absolute border border-[rgba(159,169,187,0.24)] border-solid inset-0 pointer-events-none rounded-[320px] shadow-[0px_1px_1px_0px_rgba(255,255,255,0.32)]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[4px] items-center justify-center p-[5px] relative w-full">
          <TabDark />
          <TabDark1 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_3px_0px_rgba(28,34,41,0.12)]" />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[127px]">
      <ToggleTab />
    </div>
  );
}

function ArrowUpRight() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ArrowUpRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ArrowUpRight">
          <path d={svgPaths.p1739080} fill="var(--fill-0, #0B834B)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative rounded-[4px] shrink-0">
      <ArrowUpRight />
      <p className="font-['Manrope:Semi_Bold',sans-serif] leading-[30px] not-italic relative shrink-0 text-[#0b834b] text-[19px] tracking-[-0.25px]">13,54%</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame5 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <Frame6 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame7 />
    </div>
  );
}

function Sparkchart() {
  return (
    <div className="h-[128px] overflow-clip relative shrink-0 w-full" data-name="sparkchart">
      <div className="absolute inset-[5.98%_0_-0.13%_0]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 608 120.504">
          <path clipRule="evenodd" d={svgPaths.p2af38d00} fill="url(#paint0_linear_3_42065)" fillRule="evenodd" id="Vector" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_3_42065" x1="304" x2="304" y1="3.04603e-09" y2="120.504">
              <stop stopColor="#006675" stopOpacity="0.35" />
              <stop offset="1" stopColor="#006675" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[5.98%_0_22.09%_0]" data-name="Vector">
        <div className="absolute inset-[-1.09%_-0.16%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 610 94.0639">
            <path d={svgPaths.p1aefbd80} id="Vector" stroke="var(--stroke-0, #008F99)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DateRange() {
  return (
    <div className="content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[8px] items-start leading-[18px] not-italic pb-[8px] relative shrink-0 text-[#9ea4ad] text-[13px] text-ellipsis" data-name="date range">
      <p className="overflow-hidden relative shrink-0">14 Aug, 2024</p>
      <p className="overflow-hidden relative shrink-0">to</p>
      <p className="overflow-hidden relative shrink-0">14 Aug, 2025</p>
    </div>
  );
}

function DateRange1() {
  return (
    <div className="content-stretch flex items-start pb-[8px] relative shrink-0" data-name="date range">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic overflow-hidden relative shrink-0 text-[#9ea4ad] text-[13px] text-ellipsis">Yield (%)</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <DateRange />
      <DateRange1 />
    </div>
  );
}

function ButtonGroupBaseV() {
  return (
    <div className="bg-[#f3f4f6] flex-[1_0_0] min-h-px min-w-px relative rounded-[320px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.06)]" data-name="Button group base-V2">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#131925] text-[12px]">1Y</p>
        </div>
      </div>
    </div>
  );
}

function ButtonGroupBaseV1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[320px]" data-name="Button group base-V2">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#3a424e] text-[12px]">1M</p>
        </div>
      </div>
    </div>
  );
}

function ButtonGroupBaseV2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[320px]" data-name="Button group base-V2">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#3a424e] text-[12px]">1W</p>
        </div>
      </div>
    </div>
  );
}

function ButtonGroupBaseV3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[320px]" data-name="Button group base-V2">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#3a424e] text-[12px]">1D</p>
        </div>
      </div>
    </div>
  );
}

function PeriodSelector() {
  return (
    <div className="bg-[rgba(177,187,200,0.6)] relative rounded-[320px] shrink-0 w-full" data-name="Period Selector">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[2px] items-center justify-center p-[4px] relative w-full">
          <ButtonGroupBaseV />
          <ButtonGroupBaseV1 />
          <ButtonGroupBaseV2 />
          <ButtonGroupBaseV3 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_3px_0px_rgba(28,34,41,0.12)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(159,169,187,0.4)] border-solid inset-0 pointer-events-none rounded-[320px] shadow-[0px_2px_1px_0px_rgba(255,255,255,0.2)]" />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Sparkchart />
      <Frame17 />
      <PeriodSelector />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame13 />
      <Frame8 />
      <Frame16 />
    </div>
  );
}

function PlusCircle() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="PlusCircle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="PlusCircle">
          <path d={svgPaths.pb5aed00} fill="var(--fill-0, #131925)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Question() {
  return (
    <div className="relative shrink-0 w-full" data-name="Question">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[24px] items-center px-[24px] py-[20px] relative w-full">
          <p className="flex-[1_0_0] font-['Manrope:Semi_Bold',sans-serif] leading-[26px] min-h-px min-w-px not-italic relative text-[#131925] text-[17px] whitespace-pre-wrap">About BENJI Money Fund</p>
          <PlusCircle />
        </div>
      </div>
    </div>
  );
}

function Accordion() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Accordion">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <Question />
      </div>
      <div aria-hidden="true" className="absolute border border-[#dcdee2] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function PlusCircle1() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="PlusCircle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="PlusCircle">
          <path d={svgPaths.pb5aed00} fill="var(--fill-0, #131925)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Question1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Question">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[24px] items-center px-[24px] py-[20px] relative w-full">
          <p className="flex-[1_0_0] font-['Manrope:Semi_Bold',sans-serif] leading-[26px] min-h-px min-w-px not-italic relative text-[#131925] text-[17px] whitespace-pre-wrap">Additional Information</p>
          <PlusCircle1 />
        </div>
      </div>
    </div>
  );
}

function Accordion1() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Accordion">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <Question1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#dcdee2] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Details() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Details">
      <Accordion />
      <Accordion1 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#212935] min-w-[120px] relative rounded-[8px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center min-w-[inherit] px-[20px] py-[12px] relative w-full">
          <div className="flex flex-col font-['Manrope:Semi_Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f9fafb] text-[17px] whitespace-nowrap">
            <p className="leading-[26px]">Invest</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-col items-center justify-end py-[4px] relative shrink-0 w-full" data-name="Actions">
      <Button />
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex flex-col gap-[24px] items-start p-[24px] relative rounded-[18px] shrink-0 w-[656px]">
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[18px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.05)]" />
      <Frame9 />
      <Frame14 />
      <Details />
      <Actions />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full">
      <Frame15 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative rounded-[18px] shrink-0 w-[1200px]" data-name="Container">
      <TitleSupportingText />
      <Frame12 />
    </div>
  );
}

function OnboardingRow() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center py-[24px] relative shrink-0 w-full" data-name="Onboarding Row">
      <Container />
    </div>
  );
}

function Body() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-0 top-[64px] w-[1440px]" data-name="body">
      <OnboardingRow />
    </div>
  );
}

function LogoWrapper() {
  return (
    <div className="content-stretch flex gap-[13.176px] h-[25px] items-center overflow-clip relative shrink-0 w-[112px]" data-name="logo-wrapper">
      <div className="h-[26px] relative shrink-0 w-[109px]" data-name="image 138">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[309.64%] left-[-19.87%] max-w-none top-[-104.82%] w-[135.31%]" src={imgImage138} />
        </div>
      </div>
    </div>
  );
}

function SquaresFour() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SquaresFour">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SquaresFour">
          <path d={svgPaths.p1c061c00} fill="var(--fill-0, #6D737E)" id="Vector" opacity="0.2" />
          <path d={svgPaths.p3cba2e80} fill="var(--fill-0, #6D737E)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[6px] items-center px-[4px] relative shrink-0">
      <SquaresFour />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4e5660] text-[13px] whitespace-nowrap">
        <p className="leading-[18px]">Assets</p>
      </div>
    </div>
  );
}

function NavButtonsDesktop() {
  return (
    <div className="content-stretch flex h-full items-center justify-center overflow-clip py-[14px] relative rounded-[12px] shrink-0" data-name="Nav Buttons Desktop">
      <Frame1 />
    </div>
  );
}

function HouseGrowth() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="HouseGrowth">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="HouseGrowth">
          <g id="Vector" />
          <path d={svgPaths.p35f9c80} fill="var(--fill-0, #6D737E)" id="Vector_2" opacity="0.2" />
          <path clipRule="evenodd" d={svgPaths.p1822ce00} fill="var(--fill-0, #6D737E)" fillRule="evenodd" id="Vector (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.p698aa00} fill="var(--fill-0, #6D737E)" fillRule="evenodd" id="Vector (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.pec8a000} fill="var(--fill-0, #6D737E)" fillRule="evenodd" id="Vector (Stroke)_3" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[6px] items-center px-[4px] relative shrink-0">
      <HouseGrowth />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4e5660] text-[13px] whitespace-nowrap">
        <p className="leading-[18px]">Portfolio</p>
      </div>
    </div>
  );
}

function NavButtonsDesktop1() {
  return (
    <div className="content-stretch flex h-full items-center justify-center overflow-clip py-[14px] relative shrink-0" data-name="Nav Buttons Desktop">
      <Frame2 />
    </div>
  );
}

function ArrowsLeftRight() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ArrowsLeftRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ArrowsLeftRight">
          <path d="M13 5V11H3V5H13Z" fill="var(--fill-0, #6D737E)" id="Vector" opacity="0.2" />
          <path d={svgPaths.p2c0ca980} fill="var(--fill-0, #6D737E)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[6px] items-center px-[4px] relative shrink-0">
      <ArrowsLeftRight />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4e5660] text-[13px] whitespace-nowrap">
        <p className="leading-[18px]">P2P Market</p>
      </div>
    </div>
  );
}

function NavButtonsDesktop2() {
  return (
    <div className="content-stretch flex h-full items-center justify-center overflow-clip py-[14px] relative rounded-[12px] shrink-0" data-name="Nav Buttons Desktop">
      <Frame3 />
    </div>
  );
}

function Handshake() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Handshake">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Handshake">
          <path d={svgPaths.p2e5f3870} fill="var(--fill-0, #6D737E)" id="Vector" opacity="0.2" />
          <path d={svgPaths.p22a6b470} fill="var(--fill-0, #6D737E)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[6px] items-center px-[4px] relative shrink-0">
      <Handshake />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4e5660] text-[13px] whitespace-nowrap">
        <p className="leading-[18px]">Issuers</p>
      </div>
    </div>
  );
}

function NavButtonsDesktop3() {
  return (
    <div className="content-stretch flex h-full items-center justify-center overflow-clip py-[14px] relative rounded-[12px] shrink-0" data-name="Nav Buttons Desktop">
      <Frame4 />
    </div>
  );
}

function MainNav() {
  return (
    <div className="flex-[1_0_0] h-full max-w-[1200px] min-h-px min-w-px relative" data-name="main-nav">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex gap-[16px] items-center max-w-[inherit] px-[48px] relative size-full">
          <NavButtonsDesktop />
          <NavButtonsDesktop1 />
          <NavButtonsDesktop2 />
          <NavButtonsDesktop3 />
        </div>
      </div>
    </div>
  );
}

function Stat() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-start justify-center not-italic relative shrink-0" data-name="stat">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.2] relative shrink-0 text-[#6d737e] text-[11px]">Balance:</p>
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#212935] text-[16px] tracking-[-0.5px] whitespace-nowrap">
        <p className="leading-[26px]">$1,726.03</p>
      </div>
    </div>
  );
}

function Plus() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Plus">
          <path d={svgPaths.p86b90a0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ButtonXxs() {
  return (
    <div className="bg-[#212935] content-stretch flex gap-[2px] items-center pl-[4px] pr-[8px] py-[4px] relative rounded-[16px] shrink-0" data-name="button-xxs">
      <Plus />
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[10px] text-white tracking-[-0.2px] whitespace-nowrap">
        <p className="leading-[1.2]">Add funds</p>
      </div>
    </div>
  );
}

function BalanceScreen() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex items-center justify-between pl-[10px] pr-[8px] py-[6px] relative rounded-[6px] shrink-0 w-[223px]" data-name="balance-screen">
      <div aria-hidden="true" className="absolute border border-[#ecedef] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Stat />
      <ButtonXxs />
    </div>
  );
}

function BellRinging() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="BellRinging">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="BellRinging">
          <path d={svgPaths.p1a646700} fill="var(--fill-0, #131925)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[12px] relative rounded-[8px] shrink-0" data-name="button">
      <BellRinging />
    </div>
  );
}

function NotificationDot() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#d92d20] content-stretch flex flex-col items-center justify-center left-[calc(50%+13px)] min-w-[13px] p-[2px] rounded-[320px] top-[10px]" data-name="notification dot">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">
        <p className="leading-[0.9]">23</p>
      </div>
    </div>
  );
}

function NotificationButton() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative rounded-[8px] shrink-0" data-name="notification button">
      <div aria-hidden="true" className="absolute border border-[#e6e7ea] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Button1 />
      <NotificationDot />
    </div>
  );
}

function Avatar() {
  return (
    <div className="content-stretch flex items-start mr-[-4px] pointer-events-none relative rounded-[107.5px] shrink-0 size-[32px] z-[2]" data-name="Avatar">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[107.5px] size-full" src={imgAvatar} />
      <div aria-hidden="true" className="absolute border-4 border-[#131925] border-solid inset-[-4px] rounded-[111.5px]" />
    </div>
  );
}

function List() {
  return (
    <div className="mr-[-4px] relative shrink-0 size-[24px] z-[1]" data-name="List">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="List">
          <path d={svgPaths.p2136a900} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ProfileButton() {
  return (
    <div className="bg-[#131925] content-stretch flex isolate items-center justify-center overflow-clip pl-[12px] pr-[16px] py-[8px] relative rounded-[8px] shrink-0" data-name="profile-button">
      <Avatar />
      <List />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center py-[8px] relative shrink-0" data-name="container">
      <BalanceScreen />
      <NotificationButton />
      <ProfileButton />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between max-w-[1200px] min-h-px min-w-px relative">
      <LogoWrapper />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <MainNav />
      </div>
      <Container3 />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="header">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[40px] relative w-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}

function HeaderDesktop() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="header-desktop">
      <Header />
    </div>
  );
}

function NavMenuV() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[1440px]" data-name="NAV MENU V2">
      <HeaderDesktop />
    </div>
  );
}

export default function FundsPdp() {
  return (
    <div className="bg-[#ecedef] relative size-full" data-name="Funds PDP">
      <Body />
      <NavMenuV />
    </div>
  );
}