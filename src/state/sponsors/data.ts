import { makeTier, type SponsorsState, type SponsorProps } from "./types";

import logo_ccsd from "../../images/sponsor_logos/logo_ccsd.png";
import logo_comcast from "../../images/sponsor_logos/logo_comcast.png";
import logo_haas from "../../images/sponsor_logos/logo_haas.png";
import logo_fastenal from "../../images/sponsor_logos/logo_fastenal.png";
import logo_kokoro from "../../images/sponsor_logos/logo_kokoro.jpg";
import logo_medtronic from "../../images/sponsor_logos/logo_medtronic.png";
import logo_ula from "../../images/sponsor_logos/logo_ula.png";
import logo_merrick from "../../images/sponsor_logos/logo_merrick.png";
import logo_bae from "../../images/sponsor_logos/logo_bae.svg";
import logo_yea from "../../images/sponsor_logos/logo_yea.png";
import logo_te_connectivity from "../../images/sponsor_logos/logo_te_connectivity.svg";
import logo_fabworks from "../../images/sponsor_logos/logo_fabworks.svg";
import logo_zscaler from "../../images/sponsor_logos/logo_zscaler.svg";
import logo_lockheed_martin from "../../images/sponsor_logos/logo_lockheed_martin.svg";
import logo_argosy from "../../images/sponsor_logos/logo_argosy.png";

//
// Actual data for all of our sponsors
//
const styles = {
  merrick: { background: "#002E6D" },
};

const pinkSponsors: SponsorProps[] = [
  { name: "Cherry Creek School District", logo: logo_ccsd, webpage: "https://www.cherrycreekschools.org/" },
  { name: "Comcast", logo: logo_comcast, webpage: "https://corporate.comcast.com/" },
  { name: "Gene Haas Foundation", logo: logo_haas, webpage: "https://ghaasfoundation.org" },
  { name: "Merrick", logo: logo_merrick, webpage: "https://www.merrick.com", style: styles.merrick },
];

const goldSponsors: SponsorProps[] = [
  { name: "BAE Systems", logo: logo_bae, webpage: "https://www.baesystems.com/en-us/home" },
  { name: "Medtronic", logo: logo_medtronic, webpage: "https://www.medtronic.com" },
  { name: "TE Connectivity", logo: logo_te_connectivity, webpage: "https://www.te.com/" },
  { name: "Young Engineers Association", logo: logo_yea, webpage: "https://www.youngengineers.us" },
  { name: "Fastenal", logo: logo_fastenal, webpage: "https://www.fastenal.com" },
  { name: "Lockheed Martin", logo: logo_lockheed_martin, webpage: "https://lockheedmartin.com" },
  { name: "Argosy Foundation", logo: logo_argosy, webpage: "https://www.argosy.com" }
];

const silverSponsors: SponsorProps[] = [
  { name: "United Launch Alliance", logo: logo_ula, webpage: "https://www.ulalaunch.com/"},
];

const bronzeSponsors: SponsorProps[] = [
  { name: "Fabworks", logo: logo_fabworks, description: "Use code FRC3807 at checkout. Fabworks will donate a percentage of all orders using this code to our team.", webpage: "https://www.fabworks.com/" },
  { name: "Kokoro", logo: logo_kokoro, webpage: "https://www.kokororestaurants.com/" },
  { name: "Zscaler", logo: logo_zscaler, webpage: "https://www.zscaler.com/" }
];
  
const sponsorsData: SponsorsState = {
  tiers: [
    makeTier({ title: "Pink", items: pinkSponsors }),
    makeTier({ title: "Gold", items: goldSponsors }),
    makeTier({ title: "Silver", items: silverSponsors }),
    makeTier({ title: "Bronze", items: bronzeSponsors }),
  ],
};


// Sponsor content is not dynamic, simply need to export values
export { sponsorsData };
