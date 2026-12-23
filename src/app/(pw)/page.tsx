import AdditionalInfo from "~/components/additional-info";
import Card from "~/components/card";
import Contacts from "~/components/contacts";
import Credits from "~/components/credits";
import Cv from "~/components/cv";
import Handoff from "~/components/handoff";
import Projects from "~/components/projects";
import Scene from "~/components/scene";

export default function Home() {
  return (
    <Handoff cv={<Cv lang="en" />}>
      <Scene credits={<Credits />}>
        <main className="max-w-5xl sm:mx-auto">
          <h1 className="sr-only">vapronva</h1>
          <Card
            data-part="about"
            className="shadow-[#737373]/10 [--card-photo:url(https://cdn.engineering/vapronva-pw/images/idminebg/ba-b16c-1.jpeg)] sm:p-7"
          >
            <p>
              <video
                data-part="avatar"
                muted
                autoPlay
                playsInline
                poster="https://cdn.engineering/vapronva-pw/images/pfp/new-2022-hkc-out.jpeg"
                aria-label="vapronva's avatar (2022)"
                className="float-right mb-1 ml-3 size-20 rounded-full sm:size-24"
              >
                <source
                  src="https://cdn.engineering/vapronva-pw/videos/pfp-2022-hdred.mp4"
                  type="video/mp4"
                  media="(dynamic-range: high) and (prefers-reduced-motion: no-preference)"
                />
              </video>
              I'm <b>Vladimir</b>{" "}
              <span className="font-extralight">
                ("<b>vapronva</b>" online)
              </span>
              , a 23-year-old nerdy guy from Russia. I do the whole
              DevSecGitNetMLOps <span className="text-xd">(🤡)</span> thing,
              plus networking, homelabbing, video editing and colo<s>u</s>r
              grading… Oh, and I'm a Beat Saber addict, listen to anything from
              electronic to J-Pop, tried music production and SynthV tuning.
              Fascinated by live production and tech theatre. Average Linux
              enjoyer and Mac user with 14+ YoE. Big 152-ФЗ and 63-ФЗ РФ fan.
              NLP enthusiast. Self-hosting maniac. VR fanboy. Previously an AS.
              Snowboarder. Aspiring commercial pilot.
            </p>
          </Card>
          <div className="mt-3 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:gap-6">
            <div className="sm:w-1/2">
              <Card
                data-part="education"
                className="shadow-[#a7c6d9]/10 [--card-photo:url(https://cdn.engineering/vapronva-pw/images/idminebg/od-4ba7-12.jpeg)] sm:p-6"
              >
                <p>
                  Born in Omsk, live in Saint Petersburg. Did exchanges in the
                  UK and Germany. Studied SWE, then ICT, then telecom
                  engineering{" "}
                  <span className="font-thin">(all incomplete)</span>. Currently
                  an SRE at Selectel.
                </p>
              </Card>
              <Card
                data-part="languages"
                className="mt-3 shadow-[#595659]/10 [--card-photo:url(https://cdn.engineering/vapronva-pw/images/idminebg/el-82f7-7.jpeg)] sm:mt-6 sm:p-6"
              >
                <p>
                  <b>Russian</b> natively, <b>English</b> fluently, apologetic{" "}
                  <b>German</b>.
                </p>
              </Card>
            </div>
            <div className="sm:w-1/2">
              <Card
                data-part="stack"
                className="shadow-[#595959]/10 [--card-photo:url(https://cdn.engineering/vapronva-pw/images/idminebg/el-82f7-9.jpeg)] sm:p-6"
              >
                <p>
                  I write <b>Python</b>, <b>Go</b>, and <b>TypeScript</b>;{" "}
                  <b>Bash</b> for the seams; some <b>Swift</b> and <b>Java</b>;
                  poked <b>Rust</b> and <b>C</b>. <b>Kubernetes</b> with{" "}
                  <b>Cilium</b> on <b>containerd</b>. <b>GitLab CI/CD</b>,{" "}
                  <b>Ansible</b>, <b>Terraform</b>. <b>PostgreSQL</b> and{" "}
                  <b>ClickHouse</b>; <b>SQL</b> raw dogger. Love <b>Convex</b>.{" "}
                  <b>Tailscale</b> fanatic. <b>RHEL</b>-alikes with lots of{" "}
                  <b>Ubuntu</b> in the fleet. <b>MikroTik</b> and <b>pfSense</b>{" "}
                  roots, <b>Ubiquiti</b> these days. Spoke <b>BGP</b> with{" "}
                  <b>bird</b>.
                  <span className="block leading-[0.8]">
                    <span className="text-xh font-thin">
                      Jack of all trades, master of none… Often better than a
                      master of one?
                    </span>
                  </span>
                </p>
              </Card>
            </div>
          </div>
          <AdditionalInfo />
          <Contacts />
          <Projects />
        </main>
      </Scene>
    </Handoff>
  );
}
