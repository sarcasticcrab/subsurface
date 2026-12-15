"use client";

import { useState } from "react";
import SiteNav from "../components/SiteNav";
import HopFrog, { CrayonArt } from "../components/HopFrog";
import { Rule, Section, Step, Note, Code, Diagram, Ext, PartsTable, Specs, OnThisPage, BeforeYouStart } from "../components/guide/Guide";
import { StepProgress } from "../components/guide/Progress";

const LIGHT = "#DCFFC7";
const PINK = "#f2a7c3";
const AMBER = "#e8a04a";
const BLUE = "#6f9cf0";
const RED = "#e8434f";

type Version = "lite" | "xl";

export default function BuildPage() {
  const [version, setVersion] = useState<Version>("lite");

  return (
    <main className="guide">
      <SiteNav active="build" solid />

      {/* Hero */}
      <header style={{ display: "flex", alignItems: "flex-end", gap: "4rem", padding: "10rem 4rem 4.5rem" }}>
        <div style={{ flex: "0 0 780px" }}>
          <HopFrog width={150} style={{ marginBottom: "1rem" }} label="A small frog hopping" />
          <p className="g-eyebrow">Part 1 of 3 · Build</p>
          <h1 className="g-title">Build the <i>camera</i></h1>
          <p className="g-lede">
            I designed this camera so that anyone can put one together at a kitchen table, using off-the-shelf parts and a glass food jar to keep the water out.
          </p>
          <p className="g-lede">
            There are two versions, and which one you pick depends on how much you want to spend, how comfortable you are with electronics and what tools you can get hold of.
          </p>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "1.5rem", width: 340 }}>
          <img
            src="/prototype-lite.png"
            alt="The Lite prototype: an ESP32-CAM inside a small IKEA glass jar, hung from a red and a blue rope"
            style={{ height: 340, width: "auto", display: "block" }}
          />
          <div className="g-toggle" role="group" aria-label="Choose a version">
            <button aria-pressed={version === "lite"} onClick={() => setVersion("lite")}>
              <b>Lite</b>
              <span>ESP32-CAM · about £15</span>
            </button>
            <button aria-pressed={version === "xl"} onClick={() => setVersion("xl")}>
              <b>XL</b>
              <span>Raspberry Pi · about £45</span>
            </button>
          </div>
        </div>
      </header>

      <Rule />

      {version === "lite" ? <LiteVersion /> : <XLVersion />}

      <Rule />

      {/* Next step */}
      <div className="g-cta">
        <CrayonArt
          name="guide_frog"
          viewBox="140 38 100 156"
          width={190}
          label="A frog in reading glasses holding the build guide"
          style={{ position: "absolute", right: "6rem", bottom: "2.5rem" }}
        />
        <p className="g-eyebrow" style={{ margin: 0 }}>Next up</p>
        <h2 className="g-title">Deploy your <i>camera</i></h2>
        <p>
          Once it&rsquo;s built and has passed the leak test, the next part covers where you&rsquo;re allowed to put it, how to stay safe while you do and how to come back with footage worth sharing.
        </p>
        <a href="/deploy" className="btn btn-cta">Deploy &rarr;</a>
      </div>
    </main>
  );
}

/* ───────────────────────── Lite ───────────────────────── */

function LiteVersion() {
  return (
    <div data-steps="lite">
      <BeforeYouStart
        facts={[
          ["Time", "About an hour to set up, then an afternoon to put together"],
          ["Cost", "About £15"],
          ["How hard", "Beginner friendly, with no soldering"],
          ["Steps", "8, split into two parts"],
        ]}
        need={["A computer with a USB port", "A drill with a 4mm bit", "A small flathead screwdriver", "Safety glasses and gloves", "A bowl of water for the leak test"]}
        stops={["After step 03, once the camera is set up and you've found its address", "After step 06, once it's wired up, before you close the jar", "Before the leak test, which takes 30 minutes on its own"]}
      />
      <OnThisPage items={["The Lite", "Parts", "Before you start", "Wiring and setup", "Assembly"]} />
      <StepProgress scope="lite" />
      <Section label="The Lite" sub="ESP32-CAM">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 220px", gap: "3rem", alignItems: "start" }}>
          <div className="g-body">
            <figure className="g-figure" style={{ margin: "0 0 2rem" }}>
              <img src="/180ml-container.png" alt="An empty IKEA 365+ 180ml glass jar with its lid" />
              <figcaption>IKEA 365+ 180ml, £6 for three new, or find one secondhand on eBay, Vinted or in a charity shop</figcaption>
            </figure>
            <p>
              The Lite is built around an ESP32-CAM, which is a single small board with a camera, Wi-Fi and just enough processing power to stream live video, and the whole thing sits inside a 180ml IKEA 365+ glass jar.
            </p>
            <p>
              You don&rsquo;t need to solder anything or own any specialist tools, so most people can build one in an afternoon, and it keeps the water out just as well as the XL does.
            </p>
          </div>
          <Specs rows={[
            ["Cost", "About £15"],
            ["Video", "720p"],
            ["Difficulty", "Beginner"],
            ["Best for", "Shallow ponds, streams and canals"],
            ["Housing", "IKEA 365+ 180ml, £2 each"],
            ["Power", "LiPo battery inside the jar"],
          ]} />
        </div>
      </Section>

      <Rule />

      <Section label="Parts" sub="about £15 all in">
        <PartsTable parts={[
          { item: "ESP32-CAM module (AI Thinker)", cost: "£6–8", note: <>Comes with the OV2640 camera. I get mine from <Ext href="https://www.amazon.co.uk/s?k=ESP32-CAM+AI+Thinker">Amazon</Ext>{" "}or <Ext href="https://www.aliexpress.com/w/wholesale-esp32-cam-ai-thinker.html">AliExpress</Ext>.</> },
          { item: "FTDI USB-to-serial programmer", cost: "£3–5", note: <>You only need this once, to load the firmware. Search for <Ext href="https://www.amazon.co.uk/s?k=FTDI+FT232RL+module">FTDI FT232RL module</Ext>{" "}on Amazon.</> },
          { item: "IKEA 365+ 180ml glass jar with lid", cost: "£2", note: <>New from <Ext href="https://www.ikea.com/gb/en/search/?q=365%2B+jar">IKEA</Ext>, or secondhand from <Ext href="https://www.ebay.co.uk/sch/i.html?_nkw=ikea+365+jar">eBay</Ext>{" "}or <Ext href="https://www.vinted.co.uk/catalog?search_text=ikea+365+jar">Vinted</Ext>.</> },
          { item: "3.7V 1300mAh LiPo battery, 883048, JST-PH 2.0", cost: "£5", note: <>At 8.8 × 30 × 48mm it fits inside the 180ml jar and gives roughly three to four hours of recording. Search for <Ext href="https://www.aliexpress.com/w/wholesale-883048-lipo-battery-JST-PH2.html">883048 3.7V 1300mAh JST PH2.0</Ext>{" "}on AliExpress, and check it really has the PH2.0 connector before you order.</> },
          { item: "JST-PH 2.0 pigtail lead", cost: "£2–3", note: <>A short female JST-PH 2.0 plug with bare wire ends, which the battery plugs into and which goes into the XL6019&rsquo;s screw terminals, so the battery can unplug for charging. They usually come in packs, so search for <Ext href="https://www.amazon.co.uk/s?k=JST+PH+2.0+2+pin+female+pigtail">JST PH 2.0 2 pin pigtail</Ext> on Amazon.</> },
          { item: "XL6019 boost converter with screw terminals", cost: "£3–5", note: <>This steps the battery&rsquo;s 3.7V up to the 5V the ESP32-CAM needs, and the screw terminals mean there&rsquo;s no soldering. Search for <Ext href="https://www.amazon.co.uk/s?k=XL6019+boost+converter+screw+terminal">XL6019</Ext>{" "}on Amazon, and set it to 5V before you connect anything.</> },
          { item: "6-channel 1S LiPo USB charger, JST-PH 2.0", cost: "£5", note: <>Charges up to six batteries at once over USB and takes both JST 1.25 and JST-PH 2.0. Search for <Ext href="https://www.aliexpress.com/w/wholesale-1S-lipo-charger-6-channel-JST-PH2.html">1S LiPo 6 channel charger JST PH2.0</Ext>{" "}on AliExpress, or on <Ext href="https://www.amazon.co.uk/s?k=1S+lipo+charger+6+channel+JST+PH2">Amazon</Ext>{" "}if you want it sooner.</> },
          { item: "Thin rope or paracord in two colours, 1m each", cost: "£2–3", note: "One colour on each side of the lid, so you can tell which way the camera is facing." },
          { item: "Drill and 4mm bit", cost: "–", note: "For the rope holes in the lid flaps, and worth borrowing if you don’t have one." },
          { item: "Female-to-female jumper wires", cost: "£2", note: <>For connecting the FTDI to the ESP32-CAM. Search for <Ext href="https://www.amazon.co.uk/s?k=female+to+female+jumper+wires">jumper wires</Ext>{" "}on Amazon.</> },
          { item: "Small flathead screwdriver", cost: "–", note: "For the XL6019 screw terminals, and you probably already have one." },
        ]} />
      </Section>

      <Rule />

      <Section label="Before you start" sub="read this bit first">
        <Note title="Stay safe while you build">
          <div className="g-note-grid">
            <div>
              <h5>Eyes and hands</h5>
              <p>Wear safety glasses while you drill, because flying bits of plastic can seriously injure your eyes, and wear gloves when you handle the drilled lid because the edges can be sharp. Work somewhere with plenty of fresh air.</p>
            </div>
            <div>
              <h5>Plastic dust</h5>
              <p>Drilling the lid makes fine plastic dust, so never drill near water or a drain. Catch all of it on a sheet of paper or card, fold it up and put it in general waste rather than rinsing it down a sink, because the whole point of this project is to look after the water we&rsquo;re filming.</p>
            </div>
            <div>
              <h5>Electrics</h5>
              <p>Always disconnect the battery before you touch the wiring, never put a camera in the water until it has been fully sealed and leak-tested, and never use mains power for anything that goes underwater, which means battery only.</p>
            </div>
            <div>
              <h5>Leaks</h5>
              <p>Before every trip out, leak-test the sealed jar in a bowl of water for 30 minutes and watch for bubbles, because any air escaping means the seal has failed.</p>
            </div>
          </div>
        </Note>
      </Section>

      <Rule />

      <Section label="Wiring and setup" sub="you only do this once">
        <Note title="A word about Wi-Fi and water" tone="calm">
          <p>
            Wi-Fi doesn&rsquo;t travel well through water, and the signal usually gives out within a few centimetres of the surface, so the Lite works best sitting just under the surface with your phone close by on the bank. Before you rely on it somewhere new, lower it in a little at a time while you watch the stream and find out how deep you can go before the picture drops.
          </p>
        </Note>
        <div className="g-body">
          <p>
            You only need to program the ESP32-CAM once, using the FTDI adapter plugged into your computer, and after that it runs on its own from the LiPo battery without a computer anywhere near it.
          </p>
        </div>

        <Step num="01" title="Connect the FTDI to the ESP32-CAM">
          <Diagram label="Wiring diagram: FTDI GND to ESP32-CAM GND, VCC to 5V, TX to U0R, RX to U0T, plus IO0 to GND while programming">
            <svg viewBox="0 0 460 190">
              <rect x="20" y="40" width="120" height="100" rx="10" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <text x="80" y="28" textAnchor="middle" fill={PINK} fontSize="14">FTDI adapter</text>
              {[["GND", 60], ["VCC 5V", 80], ["TX", 100], ["RX", 120]].map(([label, y]) => (
                <g key={label as string}>
                  <text x="132" y={(y as number) + 4} textAnchor="end" fill={LIGHT} fontSize="12">{label}</text>
                  <circle cx="145" cy={y as number} r="3.5" fill={LIGHT} />
                </g>
              ))}
              <rect x="300" y="40" width="140" height="100" rx="10" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <text x="370" y="28" textAnchor="middle" fill={PINK} fontSize="14">ESP32-CAM</text>
              {[["GND", 60], ["5V", 80], ["U0R", 100], ["U0T", 120]].map(([label, y]) => (
                <g key={label as string}>
                  <circle cx="295" cy={y as number} r="3.5" fill={LIGHT} />
                  <text x="308" y={(y as number) + 4} fill={LIGHT} fontSize="12">{label}</text>
                </g>
              ))}
              {[[60, 60, "#9aa39a"], [80, 80, RED], [100, 120, BLUE], [120, 100, AMBER]].map(([y1, y2, col], i) => (
                <line key={i} x1="145" y1={y1 as number} x2="295" y2={y2 as number} stroke={col as string} strokeWidth="2.2" strokeDasharray="6 4" strokeLinecap="round" />
              ))}
              <text x="230" y="176" textAnchor="middle" fill={AMBER} fontSize="13">IO0 to GND, only while programming</text>
            </svg>
          </Diagram>
          <p>
            Using female-to-female jumper wires, connect GND to GND, VCC (5V) to 5V, TX to U0R and RX to U0T. To put the board into programming mode you also need a wire from the IO0 pin to GND, and you take that one off again once programming is done.
          </p>
        </Step>

        <Step num="02" title="Upload the firmware">
          <p>
            Download and install the <Ext href="https://www.arduino.cc/en/software">Arduino IDE</Ext>, which is free, then open Preferences and paste this address into the Additional Boards Manager URLs box:
          </p>
          <Code>https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json</Code>
          <p>
            Go to Tools, then Board, then Boards Manager, search for &ldquo;esp32&rdquo; and install the Espressif package, and then choose <strong>AI Thinker ESP32-CAM</strong>{" "}as your board. Open File, Examples, ESP32, Camera, CameraWebServer, type your Wi-Fi name and password into the sketch, pick the right port and click Upload. When it&rsquo;s finished, take off the wire between IO0 and GND and press Reset.
          </p>
        </Step>

        <Step num="03" title="Find the camera’s IP address">
          <p>
            Open the Serial Monitor from the Tools menu and set it to 115200 baud, and after a reset the ESP32-CAM will print its IP address. Type that address into a browser on the same Wi-Fi network and you should see a live video stream, so make a note of it, because it&rsquo;s how you&rsquo;ll watch the footage in the field through your phone&rsquo;s hotspot, as long as the camera is close enough to the surface for the signal to get through.
          </p>
        </Step>
      </Section>

      <Rule />

      <Section label="Assembly" sub="an afternoon, roughly">
        <Step num="04" title="Make the rope handles">
          <Diagram label="Top view of the lid: a 4mm hole in each side flap, with a blue rope on one side and a red rope on the other, and the camera facing down through the base">
            <svg viewBox="0 0 460 200">
              <rect x="130" y="20" width="200" height="160" rx="14" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <rect x="80" y="70" width="50" height="60" rx="8" stroke={LIGHT} strokeWidth="1.4" fill="none" strokeDasharray="5 4" />
              <rect x="330" y="70" width="50" height="60" rx="8" stroke={LIGHT} strokeWidth="1.4" fill="none" strokeDasharray="5 4" />
              <circle cx="105" cy="100" r="5" stroke={BLUE} strokeWidth="2.5" fill="none" />
              <circle cx="355" cy="100" r="5" stroke={RED} strokeWidth="2.5" fill="none" />
              <path d="M105 100 C 85 92, 70 112, 48 100" stroke={BLUE} strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M355 100 C 375 92, 390 112, 412 100" stroke={RED} strokeWidth="4" strokeLinecap="round" fill="none" />
              <text x="105" y="152" textAnchor="middle" fill={BLUE} fontSize="13">blue rope</text>
              <text x="355" y="152" textAnchor="middle" fill={RED} fontSize="13">red rope</text>
              <circle cx="230" cy="100" r="22" stroke={PINK} strokeWidth="1.8" fill="none" />
              <polygon points="230,72 221,92 239,92" fill={PINK} />
              <text x="230" y="146" textAnchor="middle" fill={PINK} fontSize="13">camera faces down</text>
            </svg>
          </Diagram>
          <p>
            The two ropes tell you which way the camera is pointing without having to open the jar. Drill one 4mm hole in each of the two opposite flaps on the lid, thread a short length of rope through each, using two colours that are easy to tell apart like blue and red, and tie a knot on the inside to hold it. <strong>Always write down which colour is on which side before you put the camera in,</strong>{" "}because that&rsquo;s how you&rsquo;ll know where it was looking.
          </p>
          <p>
            Clean up both holes before you thread the rope by running a scalpel or pocket knife lightly around each rim to take off any raised plastic, and catch the swarf on a sheet of paper straight after drilling so it can go in general waste.
          </p>
        </Step>

        <Step num="05" title="Mount the ESP32-CAM">
          <p>
            Stick a small piece of foam or adhesive velcro to the inside of the jar&rsquo;s base and press the ESP32-CAM onto it with the lens facing down through the glass, centred and as close to the glass as you can get it without touching.
          </p>
        </Step>

        <Step num="06" title="Wire up the power">
          <Diagram label="Power circuit: the LiPo battery feeds the XL6019, which steps 3.7V up to 5V for the ESP32-CAM. The battery unplugs to go on the USB charger.">
            <svg viewBox="0 0 460 190">
              <rect x="10" y="60" width="100" height="54" rx="10" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <text x="60" y="48" textAnchor="middle" fill={PINK} fontSize="14">LiPo 3.7V</text>
              <text x="60" y="92" textAnchor="middle" fill={LIGHT} fontSize="12" opacity="0.75">JST-PH 2.0</text>
              <rect x="150" y="60" width="110" height="54" rx="10" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <text x="205" y="48" textAnchor="middle" fill={PINK} fontSize="14">XL6019</text>
              <text x="205" y="85" textAnchor="middle" fill={LIGHT} fontSize="12" opacity="0.75">3.7V to 5V</text>
              <text x="205" y="101" textAnchor="middle" fill={LIGHT} fontSize="12" opacity="0.75">screw terminals</text>
              <rect x="310" y="60" width="130" height="54" rx="10" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <text x="375" y="48" textAnchor="middle" fill={PINK} fontSize="14">ESP32-CAM</text>
              <text x="375" y="92" textAnchor="middle" fill={LIGHT} fontSize="12" opacity="0.75">5V and GND pins</text>
              <line x1="110" y1="87" x2="150" y2="87" stroke={LIGHT} strokeWidth="2" />
              <line x1="260" y1="87" x2="310" y2="87" stroke={LIGHT} strokeWidth="2" />
              <line x1="60" y1="114" x2="60" y2="152" stroke={AMBER} strokeWidth="2" strokeDasharray="6 4" />
              <text x="60" y="172" textAnchor="middle" fill={AMBER} fontSize="13">unplugs to charge</text>
            </svg>
          </Diagram>
          <p>
            Before you connect anything, set the XL6019&rsquo;s output to 5V by turning the small screw on its potentiometer with a flathead screwdriver while you measure the output with a multimeter, and only connect the ESP32-CAM once it reads 5.0V.
          </p>
          <p>
            Take the bare wire ends of the JST-PH 2.0 pigtail lead from the parts list (red is positive and black is negative), push them into the XL6019&rsquo;s input screw terminals, IN+ and IN&minus;, and tighten them down. Then run short wires from the output terminals, OUT+ and OUT&minus;, to the 5V and GND pins on the ESP32-CAM, and because the screw terminals grip bare wire on their own there&rsquo;s still no soldering.
          </p>
          <p>
            <strong>Charging the battery.</strong>{" "}When the battery runs low, open the jar, unplug the battery at its JST-PH 2.0 connector and plug it into any port on the 6-channel USB charger, then plug the charger into a USB power adapter or a laptop. Each port has its own LED, which is usually red while it&rsquo;s charging and goes off when the battery is full. If your charger lets you choose the current, set it to 0.6A for a 1300mAh battery, and a full charge takes about two hours. Never charge it while the jar is sealed or in the water.
          </p>
          <Note title="Be careful with LiPo batteries">
            <p>
              Never leave a LiPo charging unattended or near anything flammable, and never puncture, crush or short-circuit one. Always charge through the dedicated USB charger rather than plugging the LiPo straight into a USB port, store it at around half charge if you won&rsquo;t be using it for a while, and take any swollen or damaged battery to a household hazardous waste facility instead of using it again.
            </p>
          </Note>
        </Step>

        <Step num="07" title="Close the jar">
          <p>
            Because the battery lives inside the jar and the camera talks over Wi-Fi, nothing has to pass through the lid, so there&rsquo;s no cable hole to drill and no gland to fit. Press the lid down firmly so the rubber seal is squashed evenly all the way round, and use the rope handles outside the jar to place it and pull it back out.
          </p>
        </Step>

        <Step num="08" title="Test it before you go">
          <p>
            Plug the battery in to power it on, join your phone to the same Wi-Fi hotspot you put in the sketch, and open the camera&rsquo;s IP address in your phone&rsquo;s browser to check the live stream is working. Then seal the jar and sit it in a bowl of water for 30 minutes to check for leaks before you take it anywhere near a river.
          </p>
        </Step>
      </Section>
    </div>
  );
}

/* ───────────────────────── XL ───────────────────────── */

function XLVersion() {
  return (
    <div data-steps="xl">
      <BeforeYouStart
        facts={[
          ["Time", "An evening setting up the Pi, then a weekend to put together"],
          ["Cost", "About £45 for the core kit"],
          ["How hard", "Some confidence with a computer and cutting a cable"],
          ["Steps", "9, split into two parts"],
        ]}
        need={["A laptop and a microSD card reader", "A drill with 4mm and 12mm bits", "Wire cutters to cut the tether's 5V wire", "Safety glasses and gloves", "A bowl of water for the leak test"]}
        stops={["After step 05, once the Pi records video on its own", "After step 07, once everything's fitted in the jar", "Before the leak test, which takes 30 minutes on its own"]}
      />
      <OnThisPage items={["The XL", "Parts", "Before you start", "Setting up the Pi", "Assembly", "Worth knowing"]} />
      <StepProgress scope="xl" />
      <Section label="The XL" sub="Raspberry Pi">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 220px", gap: "3rem", alignItems: "start" }}>
          <div className="g-body">
            <figure className="g-figure" style={{ margin: "0 0 2rem" }}>
              <img src="/600ml-container.png" alt="An empty IKEA 365+ 600ml glass jar with its lid" />
              <figcaption>IKEA 365+ 600ml, £4 new, or find one secondhand on eBay, Vinted or in a charity shop</figcaption>
            </figure>
            <p>
              The XL puts a Raspberry Pi 3A+ and the Camera Module 3 Wide NoIR inside the bigger 600ml IKEA jar, which gets you wide-angle footage at 1080p or better and much better low-light performance, with two white LEDs to light the scene.
            </p>
            <p>
              You watch it live on a laptop through a USB cable rather than over Wi-Fi, a USB power bank inside the jar keeps it running, and you&rsquo;ll need a soldering iron for the small LED circuit and a bit more patience than the Lite.
            </p>
          </div>
          <Specs rows={[
            ["Cost", "About £45"],
            ["Video", "1080p and up"],
            ["Difficulty", "Intermediate"],
            ["Best for", "Better footage and longer sessions"],
            ["Housing", "IKEA 365+ 600ml, £4 each"],
            ["Power", "USB power bank, easy to recharge"],
            ["Live view", "USB cable to a laptop"],
          ]} />
        </div>
      </Section>

      <Rule />

      <Section label="Parts" sub="about £45 for the core kit">
        <PartsTable parts={[
          { item: "Raspberry Pi 3A+", cost: "£25", note: <>From <Ext href="https://thepihut.com/products/raspberry-pi-3-model-a-plus">The Pi Hut</Ext>{" "}or <Ext href="https://shop.pimoroni.com/products/raspberry-pi-3-a-plus">Pimoroni</Ext>. It&rsquo;s a little faster than the Zero 2W, which makes live view smoother.</> },
          { item: "Raspberry Pi Camera Module 3 Wide NoIR", cost: "£35", note: <>12MP, wide-angle and fixed focus, with no infrared filter. The wide lens suits close-up underwater scenes and NoIR copes far better in low light, although daylight footage comes out a little warm and needs correcting afterwards. From <Ext href="https://thepihut.com/products/raspberry-pi-camera-module-3-wide-nir">The Pi Hut</Ext>{" "}or <Ext href="https://shop.pimoroni.com/products/raspberry-pi-camera-module-3">Pimoroni</Ext>.</> },
          { item: "10mm white LEDs, ×2", cost: "£1–2", note: <>To light the scene, ideally high-brightness ones at 20,000mcd or more. Search for <Ext href="https://www.amazon.co.uk/s?k=10mm+white+LED+high+brightness">10mm white LED</Ext>{" "}on Amazon.</> },
          { item: "100Ω resistors, ×2", cost: "<£1", note: "One in series with each LED, which keeps the current to about 20mA at 5V. Search for 100 ohm resistor on Amazon." },
          { item: "IKEA 365+ 600ml glass jar with lid", cost: "£4", note: <>New from <Ext href="https://www.ikea.com/gb/en/search/?q=365%2B+jar">IKEA</Ext>, or secondhand from <Ext href="https://www.ebay.co.uk/sch/i.html?_nkw=ikea+365+600ml+jar">eBay</Ext>{" "}or <Ext href="https://www.vinted.co.uk/catalog?search_text=ikea+365+jar">Vinted</Ext>.</> },
          { item: "INIU Pocket Rocket P50 power bank, 10,000mAh", cost: "£12–18", note: <>Small enough to fit inside the 600ml jar and good for four to six hours. From <Ext href="https://www.amazon.co.uk/s?k=INIU+Pocket+Rocket+P50">Amazon</Ext>.</> },
          { item: "Power Bank KeepAlive (adjustable)", cost: "£7.50", note: <>Stops the power bank switching itself off because the Pi draws so little current. It goes between the power bank and the Pi, from <Ext href="https://thepihut.com/products/power-bank-keepalive-adjustable">The Pi Hut</Ext>.</> },
          { item: "USB-A to USB-A cable, 5m", cost: "£6–8", note: <>This is the tether to your laptop for live view, and you have to cut its 5V wire before using it (step 08), so buy a cheap one from <Ext href="https://www.amazon.co.uk/s?k=usb+a+to+usb+a+cable+5m">Amazon</Ext>.</> },
          { item: "Short USB-A cable, 20–30cm", cost: "£2–3", note: <>Joins the tether to the Pi&rsquo;s USB-A port inside the jar. Search for <Ext href="https://www.amazon.co.uk/s?k=short+usb+a+male+cable+20cm">short USB-A cable</Ext>{" "}on Amazon.</> },
          { item: "Wago 221-412 MINI connectors, ×3", cost: "£2–3", note: <>One each for GND, D+ and D&minus;, while the 5V wire stays cut and unconnected. Search for <Ext href="https://www.amazon.co.uk/s?k=wago+221-412+mini">Wago 221-412</Ext>{" "}on Amazon.</> },
          { item: "Rope or paracord in two colours, 1m each", cost: "£2–3", note: "One colour on each side of the lid, so you can tell which way the camera is facing." },
          { item: "PG7 waterproof cable gland", cost: "£1–2", note: <>Takes cables from 3 to 6.5mm across. Search for <Ext href="https://www.amazon.co.uk/s?k=PG7+cable+gland+waterproof">PG7 cable gland</Ext>{" "}on Amazon.</> },
          { item: "MicroSD card, 32GB or more, Class 10", cost: "£6", note: <>Holds the operating system and your footage, and UHS-1 is worth having. Search for <Ext href="https://www.amazon.co.uk/s?k=32gb+microsd+class+10+UHS-1">microSD UHS-1</Ext>{" "}on Amazon.</> },
          { item: "Drill with 4mm and 12mm bits", cost: "–", note: "4mm for the rope holes and 12mm for the cable gland in the lid." },
        ]} />
      </Section>

      <Rule />

      <Section label="Before you start" sub="read this bit first">
        <Note title="Stay safe while you build">
          <div className="g-note-grid">
            <div>
              <h5>Eyes and hands</h5>
              <p>Wear safety glasses while you drill, because flying bits of plastic can seriously injure your eyes, and wear gloves when you handle the drilled lid because the edges can be sharp. Work somewhere with plenty of fresh air.</p>
            </div>
            <div>
              <h5>Plastic dust</h5>
              <p>The XL needs three holes in the lid, and every one of them makes fine plastic dust, so never drill near water or a drain. Catch all of it on a sheet of paper or card, fold it up and put it in general waste rather than rinsing it down a sink.</p>
            </div>
            <div>
              <h5>Electrics</h5>
              <p>Always disconnect the power before you touch the wiring, never put a camera in the water until it has been fully sealed and leak-tested, and never use mains power for anything that goes underwater, which means battery only.</p>
            </div>
            <div>
              <h5>Leaks</h5>
              <p>Only ever hand-tighten the PG7 gland, because overdoing it can crack the lid. Before every trip out, leak-test the sealed jar in a bowl of water for 30 minutes and watch for bubbles, because any air escaping means the seal has failed.</p>
            </div>
          </div>
        </Note>
      </Section>

      <Rule />

      <Section label="Setting up the Pi" sub="on your laptop first">
        <Step num="01" title="Flash the operating system">
          <p>
            Download <Ext href="https://www.raspberrypi.com/software/">Raspberry Pi Imager</Ext>, which is free, put your microSD card in your laptop and choose these options in Imager:
          </p>
          <Code>{"Device:  Raspberry Pi 3A+\nOS:      Raspberry Pi OS Lite (64-bit)\nStorage: your microSD card"}</Code>
          <p>
            Before you write the card, click <strong>Edit Settings</strong>{" "}(the gear icon) and go through each tab.
          </p>
          <p>
            On the <strong>General</strong>{" "}tab, give the Pi a hostname like <code>subsurface</code>, which is how you&rsquo;ll find it on your network, and set a username and a strong password that you&rsquo;ll use to log in over SSH. Leave the Wi-Fi details blank, because the XL talks to your laptop over a USB cable rather than Wi-Fi, and set the timezone to <code>Europe/London</code>{" "}and the keyboard layout to <code>gb</code>.
          </p>
          <p>
            On the <strong>Services</strong>{" "}tab, turn on SSH and choose <em>Use password authentication</em>{" "}so it uses the username and password you just set. Leave Raspberry Pi Connect switched off, because it needs a desktop that the Lite version of the OS doesn&rsquo;t have.
          </p>
          <p>
            On the <strong>Options</strong>{" "}tab, turn on <em>Eject media when finished</em>, and you can leave telemetry off.
          </p>
          <p>
            Click <strong>Save</strong>, then <strong>Write</strong>, and confirm. When it&rsquo;s done, eject the card but don&rsquo;t put it in the Pi yet, because there are two files on it to change first.
          </p>
        </Step>

        <Step num="02" title="Turn on USB gadget mode">
          <p>
            Put the card back into your laptop and open the boot partition, which is the one you can see. Open <strong>config.txt</strong>{" "}and add this line at the very bottom:
          </p>
          <Code>dtoverlay=dwc2,dr_mode=peripheral</Code>
          <p>
            The <code>dr_mode=peripheral</code>{" "}part matters on the 3A+, because its USB port is set up as a host by default and gadget mode won&rsquo;t start without it.
          </p>
          <p>
            Then open <strong>cmdline.txt</strong>, which is a single line of text that you mustn&rsquo;t add a line break to. Find the word <code>rootwait</code>{" "}and add this straight after it, with one space before and one space after:
          </p>
          <Code>modules-load=dwc2,g_ether</Code>
          <p>
            Eject the card safely, put it in the Pi, and connect the Pi&rsquo;s USB-A port to your laptop with the tether cable, after you&rsquo;ve cut its 5V wire as described in step 08. The Pi will boot and show up on your laptop as a USB network device called <em>RNDIS/Ethernet Gadget</em>, which can take up to 90 seconds the first time.
          </p>
          <p>
            <strong>On a Mac</strong>, open System Settings and then Network, where you should see a new RNDIS/Ethernet Gadget entry. Click it, set Configure IPv4 to <em>Manually</em>, and enter:
          </p>
          <Code>{"IP Address:  192.168.7.1\nSubnet Mask: 255.255.255.0\nRouter:      192.168.7.1"}</Code>
          <p>
            Click Apply and the connection should turn green within a few seconds.
          </p>
          <p>
            <strong>On Windows</strong>, the Pi may not be recognised straight away, and if it shows up as an unknown device in Device Manager you&rsquo;ll need the RNDIS driver. In Device Manager, right-click the unknown device and choose Update Driver, then Browse my computer, then Let me pick, then Network Adapters, then Microsoft, then Remote NDIS Compatible Device. Once it&rsquo;s recognised, go to Settings, Network &amp; Internet, Change adapter options, right-click the RNDIS adapter and open Properties, then Internet Protocol Version 4 (TCP/IPv4), then Properties, choose Use the following IP address, and enter:
          </p>
          <Code>{"IP Address:      192.168.7.1\nSubnet Mask:     255.255.255.0\nDefault Gateway: 192.168.7.1"}</Code>
          <p>
            Click OK, then open Terminal on a Mac or PowerShell on Windows and log in, using the hostname you chose in step 01:
          </p>
          <Code>ssh username@subsurface.local</Code>
          <p>
            If it doesn&rsquo;t connect straight away, give the Pi another minute to finish booting and check the network settings above. Once you&rsquo;re in, give the Pi a fixed address on the USB cable, which the live view in step 04 relies on:
          </p>
          <Code>{"sudo nmcli con add type ethernet ifname usb0 con-name usb0 \\\n  ipv4.method manual ipv4.addresses 192.168.7.2/24\nsudo nmcli con up usb0"}</Code>
          <p>
            From now on the Pi will always be at <code>192.168.7.2</code>, so you can also log in with <code>ssh username@192.168.7.2</code> if the name ever stops working.
          </p>
        </Step>

        <Step num="03" title="Connect and test the camera">
          <p>
            With the Pi switched off, connect the Camera Module 3 Wide NoIR to the CSI ribbon port. The connector is fragile, so lift the latch gently, slide the ribbon in with its contacts facing away from the latch, and press the latch back down. Then power up, log in over SSH and take a test photo:
          </p>
          <Code>rpicam-still -o test.jpg</Code>
          <p>
            If a photo gets saved, the camera is working. On older versions of Raspberry Pi OS this command is called <code>libcamera-still</code>, and the same goes for <code>rpicam-vid</code>{" "}below.
          </p>
        </Step>

        <Step num="04" title="Set up live view">
          <p>
            Install the streaming software over your SSH connection:
          </p>
          <Code>{"sudo apt update\nsudo apt install -y ffmpeg"}</Code>
          <p>
            Make a script that starts the stream:
          </p>
          <Code>nano ~/stream.sh</Code>
          <p>
            Paste this in:
          </p>
          <Code>{"#!/bin/bash\nrpicam-vid -t 0 --inline --listen -o tcp://0.0.0.0:8888"}</Code>
          <p>
            Then make it executable and set it to run every time the Pi starts:
          </p>
          <Code>{"chmod +x ~/stream.sh\ncrontab -e\n# add this line:\n@reboot /home/username/stream.sh"}</Code>
          <p>
            Install <Ext href="https://www.videolan.org/vlc/">VLC</Ext>{" "}on your laptop, which is free, and with the Pi plugged in and booted, go to Media, then Open Network Stream, and enter:
          </p>
          <Code>tcp/h264://192.168.7.2:8888</Code>
          <p>
            You should now see a live 1080p picture from the camera, coming over the USB cable without any Wi-Fi involved.
          </p>
        </Step>

        <Step num="05" title="Set up recording">
          <p>
            To record straight to the SD card so you don&rsquo;t need the laptop once it&rsquo;s in the water, use:
          </p>
          <Code>{"rpicam-vid -t 3600000 -o /home/username/footage.h264\n# records for an hour, and -t is in milliseconds"}</Code>
          <p>
            Or for a time-lapse, taking one frame every 10 seconds for an hour:
          </p>
          <Code>rpicam-still -t 3600000 --timelapse 10000 -o /home/username/frame%04d.jpg</Code>
        </Step>
      </Section>

      <Rule />

      <Section label="Assembly" sub="a weekend, roughly">
        <Step num="06" title="Drill the rope and cable holes">
          <Diagram label="Top view of the lid: a 4mm rope hole in each side flap, blue rope on one side and red on the other, and a 12mm hole in the middle for the PG7 cable gland">
            <svg viewBox="0 0 460 200">
              <rect x="110" y="20" width="240" height="160" rx="14" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <rect x="60" y="70" width="50" height="60" rx="8" stroke={LIGHT} strokeWidth="1.4" fill="none" strokeDasharray="5 4" />
              <rect x="350" y="70" width="50" height="60" rx="8" stroke={LIGHT} strokeWidth="1.4" fill="none" strokeDasharray="5 4" />
              <circle cx="85" cy="100" r="5" stroke={BLUE} strokeWidth="2.5" fill="none" />
              <circle cx="375" cy="100" r="5" stroke={RED} strokeWidth="2.5" fill="none" />
              <path d="M85 100 C 68 92, 55 112, 32 100" stroke={BLUE} strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M375 100 C 392 92, 405 112, 428 100" stroke={RED} strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="230" cy="100" r="11" stroke={AMBER} strokeWidth="2.5" fill="none" />
              <text x="230" y="70" textAnchor="middle" fill={AMBER} fontSize="13">12mm hole for the PG7 gland</text>
              <text x="85" y="152" textAnchor="middle" fill={BLUE} fontSize="13">blue rope</text>
              <text x="375" y="152" textAnchor="middle" fill={RED} fontSize="13">red rope</text>
            </svg>
          </Diagram>
          <p>
            Drill a 4mm hole in each of the two opposite lid flaps for the ropes, thread one colour through each and tie a knot on the inside to hold it. Then drill a 12mm hole in the middle of the lid for the PG7 cable gland, push the gland through from the top and screw the lock nut on underneath.
          </p>
          <p>
            Clean up every hole by running a scalpel or pocket knife lightly around the rim to take off any raised plastic, which stops the rope and the gland cutting into the lid over time. <strong className="warn">Catch all the swarf on paper and put it in general waste straight away, and never let any of it near water.</strong>
          </p>
        </Step>

        <Step num="07" title="Fit the Pi, camera and LEDs">
          <p>
            Put some foam in the bottom of the jar to cushion the Pi and stop it moving, and fix the Pi in with the camera ribbon facing up. Sit the camera face down against the glass base on a small foam pad, centred and as close to the glass as you can get it without touching, and route the ribbon neatly without any sharp bends or kinks.
          </p>
          <p>
            Put the two LEDs either side of the lens, facing down through the glass and as evenly spaced as you can manage so they don&rsquo;t throw shadows. Wire each one in series with a 100&Omega; resistor, then connect both to the 5V and GND output of the power bank through the KeepAlive, which means they&rsquo;re on whenever the power bank is on and you don&rsquo;t need to control them from the Pi.
          </p>
          <Note title="Why daylight footage looks pink" tone="calm">
            <p>
              The NoIR camera has no infrared filter, so it picks up infrared from daylight and gives everything a slightly warm, pinkish cast. That&rsquo;s normal, and a white balance adjustment in any video editor fixes it, and it&rsquo;s the price you pay for much better low-light footage in murky or shaded water. If you want accurate colour straight out of the camera, an infrared filter in front of the lens is something I&rsquo;d like to add later.
            </p>
          </Note>
        </Step>

        <Step num="08" title="Prepare the tether cable">
          <p>
            <strong className="warn">Before anything else, cut the 5V wire.</strong>{" "}The Pi gets its power from the power bank inside the jar, and if the tether also carries 5V from your laptop the two supplies will fight each other and could damage the Pi or the laptop. Strip back a little of the cable&rsquo;s outer sheath near one end to get at the four wires inside, which are 5V (red), GND (black), D+ (green) and D&minus; (white), then cut the red wire right through, fold both ends back and wrap each one separately in electrical tape so they can&rsquo;t touch anything.
          </p>
          <p>
            Cut the USB-A plug off one end of the cable and feed that end through the PG7 gland from the outside, leaving enough slack inside to reach the middle of the jar comfortably, then tighten the gland cap until it grips the cable, by hand only.
          </p>
          <p>
            Strip the three remaining wires inside the jar (GND, D+ and D&minus;) and do the same to the short USB-A cable that goes to the Pi, then join each matching pair with a Wago connector by pushing the two wires into opposite sides until they click.
          </p>
          <p>
            Plug the short cable&rsquo;s USB-A plug into the Pi, and the other end of the tether runs up the bank to your laptop for live view.
          </p>
        </Step>

        <Step num="09" title="Power up and test">
          <Diagram label="How the XL connects: the power bank inside the jar powers the Pi, and the Pi sends video up the USB tether to a laptop running VLC">
            <svg viewBox="0 0 460 170">
              <rect x="10" y="50" width="100" height="62" rx="10" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <text x="60" y="38" textAnchor="middle" fill={PINK} fontSize="14">power bank</text>
              <text x="60" y="78" textAnchor="middle" fill={LIGHT} fontSize="12" opacity="0.75">inside the jar</text>
              <text x="60" y="94" textAnchor="middle" fill={LIGHT} fontSize="12" opacity="0.75">10,000mAh</text>
              <line x1="110" y1="81" x2="190" y2="81" stroke={LIGHT} strokeWidth="2.5" />
              <rect x="190" y="50" width="80" height="62" rx="10" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <text x="230" y="38" textAnchor="middle" fill={PINK} fontSize="14">Pi in jar</text>
              <text x="230" y="86" textAnchor="middle" fill={LIGHT} fontSize="12" opacity="0.75">sealed</text>
              <line x1="270" y1="81" x2="350" y2="81" stroke={AMBER} strokeWidth="2.5" strokeDasharray="7 4" />
              <rect x="350" y="50" width="100" height="62" rx="10" stroke={LIGHT} strokeWidth="1.8" fill="none" />
              <text x="400" y="38" textAnchor="middle" fill={PINK} fontSize="14">laptop</text>
              <text x="400" y="86" textAnchor="middle" fill={LIGHT} fontSize="12" opacity="0.75">VLC live view</text>
              <text x="150" y="132" textAnchor="middle" fill={LIGHT} fontSize="13">power</text>
              <text x="310" y="132" textAnchor="middle" fill={AMBER} fontSize="13">USB tether, data only</text>
            </svg>
          </Diagram>
          <p>
            Connect the power bank to the Pi inside the jar and plug the tether into your laptop, then give the Pi 30 to 60 seconds to boot until it shows up as a USB network device. Open VLC, enter the stream address and check the live view is working before you seal anything.
          </p>
          <p>
            Once it is, seal the jar and sit it in a bowl of water for 30 minutes, watching for bubbles that would mean a leak, and don&rsquo;t take it out to a river until it passes.
          </p>
        </Step>
      </Section>

      <Rule />

      <Section label="Worth knowing" sub="things I learned the hard way">
        <ul className="g-list g-body">
          <li><strong>Heat.</strong>{" "}The Pi gets warm when it&rsquo;s working hard and the sealed jar has no way of cooling it, so in warm water or direct sun I&rsquo;d keep deployments under two hours.</li>
          <li><strong>Fish and the LEDs.</strong>{" "}The LEDs light things up to about 20 to 30cm from the lens, but some fish will keep their distance from them at close range.</li>
          <li><strong>If live view keeps dropping out,</strong>{" "}check the Wago connections on D+ and D&minus; first, because that&rsquo;s almost always where the problem is.</li>
          <li><strong>VPNs.</strong>{" "}Turn off any VPN on your laptop before you connect, because it can get in the way of the USB network connection.</li>
        </ul>
      </Section>
    </div>
  );
}
