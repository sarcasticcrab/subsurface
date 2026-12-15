import SiteNav from "../components/SiteNav";
import HopFrog, { CrayonArt } from "../components/HopFrog";
import { Rule, Section, Block, Note, OnThisPage, BeforeYouStart } from "../components/guide/Guide";

export default function DeployPage() {
  return (
    <main className="guide">
      <SiteNav active="deploy" solid />

      {/* Hero */}
      <header style={{ display: "flex", alignItems: "flex-end", gap: "4rem", padding: "10rem 4rem 4.5rem" }}>
        <div style={{ maxWidth: 820 }}>
          <p className="g-eyebrow">Part 2 of 3 · Deploy</p>
          <h1 className="g-title">Deploy your <i>camera</i></h1>
          <p className="g-lede">
            Putting a camera into a river or canal for the first time is genuinely exciting, because there&rsquo;s a whole world down there that almost nobody ever gets to see.
          </p>
          <p className="g-lede">
            None of what follows is meant to put you off, and it&rsquo;s here so that you come home safe, stay on the right side of the law and leave the water in a better state than you found it.
          </p>
        </div>
        <CrayonArt
          name="mini_hold"
          viewBox="266 46 50 54"
          width={230}
          label="A frog holding a Subsurface camera out on its cord"
          style={{ marginLeft: "auto", marginRight: "4rem" }}
        />
      </header>

      <BeforeYouStart
        facts={[
          ["Time", "30 minutes to leak-test at home, then a few hours at most in the water"],
          ["Who", "Never on your own: take at least one other person"],
          ["Where", "Somewhere you’re allowed to be, like a canal towpath or public footpath"],
          ["Cost", "Nothing, once you’ve built the camera"],
        ]}
        needTitle="Take with you"
        need={["Wellies that come above the ankle", "Waterproof or nitrile gloves", "Long sleeves and long trousers", "Rope to tie the camera to something fixed", "Your phone, charged"]}
        stopsTitle="Before you leave home"
        stops={["Leak-test the sealed jar in a bowl of water for 30 minutes", "Check the water quality on Swimfo or the Surfers Against Sewage map", "Check you’re allowed to use the bank, or ask the landowner", "Decide when you’ll pull the camera out"]}
      />
      <OnThisPage items={["Staying safe", "Where you’re allowed", "Putting it in", "Looking after the river"]} />

      <Rule />

      {/* Safety */}
      <Section label="Staying safe" sub="read this before you go near water">
        <Note title="Treat every site as a risk">
          <p>
            UK waterways carry serious health risks that you often can&rsquo;t see, so treat every place you deploy as a potential hazard and take the same precautions every time, however clean the water looks.
          </p>
        </Note>

        <Block title="Sewage and water quality">
          <p>
            Water companies are legally allowed to release untreated sewage into rivers, lakes and the sea during heavy rain, and plenty of them do it routinely. The Environment Agency recorded 291,492 storm overflow spills in England in 2025, and that was counted as a good year.
          </p>
          <p>
            You can&rsquo;t tell by looking whether a stretch of water has had a recent spill, so I&rsquo;d assume any freshwater in the UK could be contaminated and take these precautions:
          </p>
          <ul className="g-list">
            <li>Stay out of the water, because the cameras are designed to go in from the bank or a bridge and you should never need to wade in.</li>
            <li>Keep your hands out of the water unless you really need to, and if you do get them wet, wash them properly before you touch your face and again as soon as you get home.</li>
            <li><strong className="warn">Don&rsquo;t go near the water at all if you have any open cuts, wounds or broken skin,</strong>{" "}because bacteria in the water, including E. coli and the one that causes leptospirosis (Weil&rsquo;s disease), can get in through even a small break in the skin and make you seriously ill.</li>
            <li>After any contact with the water or wet soil from the bank, wash your skin thoroughly with soap and water.</li>
            <li>Check the water quality where you&rsquo;re going before you set off, using the Environment Agency&rsquo;s <strong>Swimfo</strong>{" "}tool or the <strong>Surfers Against Sewage</strong>{" "}pollution map, which both show near-live spill data for a lot of sites.</li>
          </ul>
        </Block>

        <Block title="Weil’s disease">
          <p>
            Leptospirosis is a bacterial infection that spreads through the urine of infected animals, especially rats, which gets into water and wet soil, and it&rsquo;s found in waterways all over the UK. Symptoms usually show up between 2 and 30 days after exposure and can include fever, headaches and aching muscles, and in severe cases organ failure.
          </p>
          <p>
            If you get flu-like symptoms within a month of being out with the camera, tell your GP that you&rsquo;ve been near freshwater, because it responds well to antibiotics when it&rsquo;s caught early. Always wash your hands after handling anything that&rsquo;s been in or near the water.
          </p>
        </Block>

        <Block title="What to wear">
          <p>
            Dressing for it protects you from the health risks and from the physical ones too.
          </p>
          <ul className="g-list">
            <li><strong>Footwear.</strong>{" "}Wear wellies that come up above the ankle, because riverbanks and towpaths are often muddy, slippery and uneven. Never go in open-toed shoes, trainers or anything that gets waterlogged, and soles with a deep tread grip wet grass and mud far better than smooth rubber.</li>
            <li><strong>Gloves.</strong>{" "}Wear waterproof or nitrile gloves when you handle anything that&rsquo;s going near or into the water, and disposable nitrile ones are cheap and do the job.</li>
            <li><strong>Clothes.</strong>{" "}Wear long trousers and long sleeves to keep your skin covered, especially in long grass or reeds where there might be ticks, and avoid anything loose that could catch on the kit or on branches.</li>
            <li><strong>Hi-vis.</strong>{" "}If you&rsquo;re near a road, a bridge or a busy path, a hi-vis vest is worth wearing, because ropes and cables on the ground can trip other people up.</li>
            <li><strong>Sun and cold.</strong>{" "}The water reflects sunlight, so you get more UV than you&rsquo;d expect in summer and sun protection is worth it, while in winter a riverbank can be a lot colder than the land around it, so wear layers and bring a waterproof.</li>
          </ul>
        </Block>

        <Block title="Hazards at the water’s edge">
          <ul className="g-list">
            <li><strong>Slippery banks.</strong>{" "}Wet grass, slimy stones and soft mud can drop you into the water without warning, so never lean out over the water to place or pull out the camera, and use a rope long enough that you can do it from somewhere safe and steady on the bank.</li>
            <li><strong>Never go alone.</strong>{" "}Always take at least one other person with you, because if you fall in, especially when it&rsquo;s cold, hypothermia can set in quickly, and someone with you can get help and pull you out safely.</li>
            <li><strong>Cold water shock.</strong>{" "}Falling into cold water makes you gasp without meaning to, which can drown you even in shallow water, so if you do fall in, try to float on your back and shout for help rather than trying to swim.</li>
            <li><strong>Children.</strong>{" "}Never leave children unsupervised near the water at any point while you&rsquo;re deploying.</li>
          </ul>
        </Block>
      </Section>

      <Rule />

      {/* Legal access */}
      <Section label="Where you’re allowed" sub="England, Wales and Scotland">
        <Block title="Your rights in England and Wales">
          <p>
            Access to rivers in England and Wales is a lot more restricted than most people realise, and very different from Scotland. <strong>Only around 2 to 3% of rivers in England and Wales have a clear public right of access,</strong>{" "}and these are mostly the bigger navigable rivers and canals looked after by the Environment Agency or the Canal &amp; River Trust, plus a few stretches covered by specific access agreements.
          </p>
          <p>
            The Countryside and Rights of Way Act 2000 (CRoW) gives you a right to roam over open land, but that doesn&rsquo;t cover rivers, lakes or their banks unless they sit inside designated open access land. Even where a public footpath runs alongside a river, your right of way covers the path itself and not the water or the bank beyond it.
          </p>
          <p>
            Most riverbanks are privately owned, and the riparian landowner, meaning whoever owns the land next to the water, usually owns the bank and half the riverbed. Using their bank to put a camera in without permission is technically trespass, even when the bank looks open and has no fence.
          </p>
        </Block>

        <Block title="Where you don’t need permission">
          <ul className="g-list">
            <li><strong>Canal &amp; River Trust waterways.</strong>{" "}All the canals and rivers the Canal &amp; River Trust manages are open to the public, the towpaths are public rights of way, and you can deploy from them, so their website&rsquo;s map of the network is a good place to start.</li>
            <li><strong>Environment Agency navigable rivers.</strong>{" "}The big navigable rivers the Environment Agency manages, including stretches of the Thames and the Severn, are open to people using them for recreation.</li>
            <li><strong>Public paths beside water.</strong>{" "}If a public footpath or bridleway runs next to the water, you can use it and deploy from it, as long as you don&rsquo;t wander onto private land beyond the edge of the path.</li>
            <li><strong>Open access land under CRoW.</strong>{" "}Some lake shores and riverbanks fall inside CRoW open access land, which you can check on Natural England&rsquo;s Magic Map before you go.</li>
            <li><strong>Scotland.</strong>{" "}Under the Land Reform (Scotland) Act 2003 there&rsquo;s a general right of responsible access to land and inland water, so you can deploy on the vast majority of Scottish waterways as long as you follow the Scottish Outdoor Access Code.</li>
          </ul>
        </Block>

        <Block title="Private land, so ask first">
          <p>
            If you want to deploy somewhere that isn&rsquo;t covered by a public right of way or open access land, you need permission from the landowner before you visit, and that includes farmland, private lakes and most stretches of river outside the navigable network.
          </p>
          <p>
            In my experience most landowners are happy to help when you ask politely and explain that the project is about the environment and isn&rsquo;t making anyone money. Get in touch before you go, tell them about Subsurface, describe exactly where and how you want to put the camera in, and ask for permission in writing if you can.
          </p>
          <Note title="Don’t trespass">
            <p>
              Never deploy on private land without clear permission. In England and Wales trespass is a civil matter, which means the landowner can ask you to leave and may claim damages, and any kit you leave behind could be treated as abandoned. More than that, trespassing damages the reputation of citizen science projects and the relationships that let the rest of us keep getting access.
            </p>
          </Note>
        </Block>
      </Section>

      <Rule />

      {/* Placement */}
      <Section label="Putting it in" sub="where, how deep, which way">
        <Block title="Picking a spot">
          <p>
            A good spot is one you&rsquo;re legally allowed to use, that you can reach safely and that&rsquo;s likely to give you useful footage, so it&rsquo;s worth thinking about these before you choose:
          </p>
          <ul className="g-list">
            <li><strong>Depth.</strong>{" "}The Lite needs to sit just under the surface, because its Wi-Fi signal only gets through a few centimetres of water. The XL&rsquo;s 5m cable lets it go deeper, but both rely on the seal of a food jar, so I&rsquo;d treat them as shallow-water cameras and neither is made for diving depths.</li>
            <li><strong>Flow.</strong>{" "}Fast water will push the camera out of position, so in a river with a strong current tie it to something fixed, like a bridge strut, a stake in the riverbed or a weighted base, and point it downstream.</li>
            <li><strong>The riverbed.</strong>{" "}Sand and soft silt cloud up as soon as the camera goes in, so give it a few minutes to settle before you start recording.</li>
            <li><strong>Light.</strong>{" "}In most UK rivers the light drops off sharply below about 30cm because the water is so cloudy, so put the camera in the shallowest spot that still keeps it underwater and point it towards wherever the light is coming from, which usually means angling it up slightly.</li>
          </ul>
        </Block>

        <Block title="Knowing which way it’s facing">
          <p>
            The two coloured ropes on both versions are the main way you&rsquo;ll know which direction the camera is facing once it&rsquo;s in the water, so before every deployment:
          </p>
          <ul className="g-list">
            <li>Take a photo or write down which rope colour faces which direction or landmark, for example &ldquo;blue rope faces upstream&rdquo;.</li>
            <li>Put that in your notes when you upload the observation, because it makes your footage far more useful to anyone trying to understand the river.</li>
            <li>If you can&rsquo;t be sure which way it&rsquo;s facing from the bank, pull it out and put it back in again rather than uploading footage that could be pointing anywhere.</li>
          </ul>
        </Block>

        <Block title="Tying it off and getting it back">
          <ul className="g-list">
            <li>Always tie the camera to something fixed on the bank before it goes in, because a loose camera will drift off and either get lost or end up blocking something.</li>
            <li>Lower it in and lift it out by the rope handles, and on the XL never pull it by the tether cable, because that can break the seal.</li>
            <li>Mark where the rope is tied so other people on the path can see it, and a bright flag or ribbon on the anchor point stops people tripping and lets them know there&rsquo;s kit in the water.</li>
            <li>Decide when you&rsquo;ll pull it out before you leave it, and don&rsquo;t leave it unchecked for more than a few hours.</li>
          </ul>
        </Block>
      </Section>

      <Rule />

      {/* Environmental ethics */}
      <Section label="Looking after the river" sub="leave it better than you found it">
        <Block title="Leave no trace">
          <p>
            Subsurface is about looking after the water, so I think we should hold ourselves to a higher standard than whatever the law requires, and every deployment should leave the site exactly as you found it, or better.
          </p>
          <ul className="g-list">
            <li>Take away all your kit, packaging, cable ties and anything else you brought with you.</li>
            <li>Don&rsquo;t cut back plants, move rocks or dig into the bank to get a better camera position.</li>
            <li>If you find litter at the site, take it home with you and log it as an observation.</li>
            <li>Try not to keep going back to the same fragile spot, because repeated footsteps damage the plants and soil on the bank.</li>
          </ul>
        </Block>

        <Block title="Disturbing wildlife">
          <ul className="g-list">
            <li>Move slowly and quietly near the water, because sudden noise and movement on the bank scares off fish and invertebrates and you&rsquo;ll get worse footage.</li>
            <li>Don&rsquo;t deploy near known nesting sites during the breeding season, especially for kingfishers, herons and otters, which are all easily disturbed.</li>
            <li>If you come across a protected species like an otter, a water vole or a native crayfish, keep your distance, and record the sighting and upload it as an observation.</li>
            <li>Keep artificial light to a minimum, because bright light disorients fish and invertebrates and can stress or harm them. The XL&rsquo;s two small LEDs only reach the 20 to 30cm in front of the lens, which is fine, but never add torches, floodlights or anything that flashes.</li>
          </ul>
        </Block>

        <Block title="Recording honestly">
          <p>
            The footage is only as useful as it is honest, so record what you actually see rather than what you were hoping to find. Finding nothing alive is just as valuable as finding plenty, and accurate records of pollution or poor water are exactly what this project is here to bring to light.
          </p>
          <p>
            If you see signs of something illegal, like fly-tipping, pollution being discharged or rubbish being dumped deliberately, report it to the Environment Agency on 0800 80 70 60, which is open 24 hours, as well as uploading it to Subsurface.
          </p>
        </Block>
      </Section>

      <Rule />

      {/* Next step */}
      <div className="g-cta">
        <HopFrog width={150} label="A small frog hopping" />
        <p className="g-eyebrow" style={{ margin: 0 }}>Next up</p>
        <h2 className="g-title">Upload your <i>observation</i></h2>
        <p>
          Once you&rsquo;ve got some footage, add it to the map so it becomes part of a shared record of what&rsquo;s living in, and happening to, the UK&rsquo;s rivers, canals and ponds.
        </p>
        <a href="/map" className="btn btn-cta">Go to the map &rarr;</a>
      </div>
    </main>
  );
}
