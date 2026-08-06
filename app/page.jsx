import Photo from "@/components/Photo";
import Social from "@/components/Social";
import Stats from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

export default function Home() {
  return (
    <main className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col items-center justify-between h-full xl:flex-row md:pt-8 xl:pb-20">
          {/* Text Content */}
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-silver text-lg uppercase tracking-[3px]">
              Software Developer
            </span>
            <h1 className="h1 mb-4 xl:mb-6 mt-2">
              Nitish <br />
              <span className="text-accent">Chaudhary</span>
            </h1>
            <p className="max-w-[480px] mb-8 text-white/70 text-lg leading-relaxed">
              I build high-performance solutions with precision and intent.
            </p>
            <div className="flex flex-col xl:flex-row gap-6 items-center">
              <Button variant="outline" size="lg">
                <a
                  href="/assets/resume/Nitish_CV_Latest.pdf"
                  download
                  className="flex items-center gap-3"
                >
                  <span>Download CV</span>
                  <FiDownload className="text-lg" />
                </a>
              </Button>
              <div className="mb-8 xl:mb-0">
                <Social />
              </div>
            </div>
          </div>
          {/* Photo */}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <Stats />
    </main>
  );
}

