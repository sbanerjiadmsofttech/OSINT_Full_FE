// "use client";
// import { Button } from "@/components/button";
// import { Globe } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// export default function LandingPage() {
//   // const { data: session } = useSession({ required: true })
//   const router = useRouter();

//   return (
//     <div className="min-h-screen bg-[#131313] w-full overflow-hidden  ">
//       {/* Navigation */}
//       <div className="hero-section min-h-screen">
//         <nav className=" ">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between h-16">
//               <div className="flex items-center z-10">
//                 {/* <h1 className="text-3xl font-bold text-white">K2K Discovery</h1> */}
//                 <Image
//                   src="/img/k2k-horizon-logo-light.svg"
//                   alt="logo"
//                   width={130}
//                   height={60}
//                   className="mt-5 z-10"
//                 />
//               </div>
//               <div className="flex items-center space-x-4">
//                 <Link
//                   href="/login"
//                   className="block text-base font-bold px-6 py-2  text-[--theme-color] rounded-full border border-[--theme-color]"
//                 >
//                   Log In
//                 </Link>
//                 <Link href="/signup">
//                   <button className="w-full h-[44px] bg-[--theme-color] text-white rounded-full font-semibold text-[15px] px-8 flex items-center justify-center border border-[--theme-color]">
//                     Get Started
//                   </button>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </nav>

//         {/* Hero Section */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 ">
//           <div className="text-center  flex flex-col gap-[14px] relative">
//             <div className="flex justify-center">
//               <span className="z-10  border border-white/50 flex justify-center items-center rounded-full px-4 py-2 bg-gradient-to-r from-white/10  to-white/5 ">
//                 {/* <Image
//                   src="/icon/Frame.svg"
//                   alt="logo"
//                   width={24}
//                   height={24}
//                   className="m-2"
//                 /> */}
//                 <Globe className="w-4 h-4 text-[--theme-color]" />
//                 <span className="text-white text-sm ml-2">Data Intelligence</span>
//               </span>
//             </div>

//             <div>
//               <h1 className="text-7xl font-bold  text-transparent bg-clip-text bg-gradient-to-r from-white to-[#77A9FF]  sm:text-5xl md:text-6xl">
//                 Empower Your
//               </h1>
//               <h1
//                 className="text-7xl  mt-2 font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#77A9FF]  sm:text-5xl md:text-6xl"
//                 style={{ lineHeight: "1.25" }}
//               >
//                 Digital Intelligence
//               </h1>
//             </div>

//             <p className="text-xl font-light text-white">
//               Simplify{" "}
//               <span className="text-[#77A9FF] font-bold"> data discovery</span>{" "}
//               and{" "}
//               <span className="text-[#77A9FF] font-bold ">
//                 {" "}
//                 enhance security
//               </span>{" "}
//               with our intuitive platform.
//             </p>

//             <div>
//               <Button
//                 appearance="primary"
//                 onClick={() => router.push("/signup")}
//                 className="font-bold z-10 bg-[--theme-color] text-white"
//               >
//                 Try It Now
//               </Button>

//               {/* <Button
//                 appearance="secondary"
//                 onClick={() => router.push("/login")}
//                 className="ml-4 px-10 bg-transparent border border-white"
//               >
//                 Log In
//               </Button> */}
//             </div>

//             {/* <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
//               <div className="rounded-md shadow">
//                 <Link
//                   href="/signup"
//                   className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10"
//                 >
//                   Get started
//                 </Link>
//               </div>
//               <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
//                 <Link
//                   href="/login"
//                   className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
//                 >
//                   Sign in
//                 </Link>
//               </div>
//             </div> */}
//             <div className="absolute -inset-4 w-full h-1/3 top-[150px] left-1/2 -translate-x-1/2 bg-[--theme-color] opacity-40 blur-3xl rounded-full"></div>

//             <div className="mt-8 relative justify-items-center">
//               {/* Glowing background behind image */}
//               {/* <div className="absolute -inset-4 bg-[--theme-color] opacity-20 blur-3xl rounded-[32px]"></div> */}

//               <Image
//                 src="/img/common-dashboard-sample.png"
//                 alt="Credential Exposure Intelligence Dashboard"
//                 width={1000}
//                 height={600}
//                 className="relative rounded-[24px] border border-white/10 shadow-lg shadow-blue-500/10"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { TrustBar } from "@/components/landing/trust-bar";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { DataSources } from "@/components/landing/data-sources";
import { LiveViews } from "@/components/landing/live-views";
import { WhyChoose } from "@/components/landing/why-choose";
import { UseCases } from "@/components/landing/use-cases";
import { OutputsSection } from "@/components/landing/outputs-section";
import { CTASection } from "@/components/landing/cta-section";
import { FAQSection } from "@/components/landing/faq-section";
import { Footer } from "@/components/landing/footer";
import { BookDemoModal } from "@/components/landing/book-demo-modal";
import { FrameworksSection } from "@/components/landing/frameworks-section";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0e0e11]">
      <Navbar />
      <Hero />
      <TrustBar />
      <FrameworksSection />
      <FeaturesSection />
      <HowItWorks />
      <DataSources />
      <LiveViews />
      <WhyChoose />
      <UseCases />
      <OutputsSection />
      <CTASection />
      <FAQSection />
      {/* <Footer /> */}
      <BookDemoModal />
    </main>
  );
}
