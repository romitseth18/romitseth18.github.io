/*
  ============================================================
  EDIT THIS FILE TO CUSTOMIZE YOUR WEBSITE
  ============================================================
  Everything on the page — your name, tagline, bio, research
  interests, links, publications and accent colour — is read
  from this one file. You can edit it directly on GitHub:
  open data.js in your repository, click the pencil icon,
  change the text between the quotes, and commit the change.
  Your site updates automatically within a minute or two.

  Rules of thumb:
  - Keep the quotes "..." around text, and the comma at the
    end of each line.
  - To add a link or publication, copy a whole { ... } block,
    paste it below, and change the values.
  - To remove one, delete its whole { ... } block.
  - "featured: true" on a publication pins it to the
    "Selected publications" area at the top of the list.

  Publications ALSO update automatically from ORCID: a weekly
  GitHub Action refreshes publications-auto.json, and the page
  adds any genuinely new papers it finds there. Your manual
  list below always wins and is never overwritten. See the
  autoSync settings just above the publications list, and the
  "Automatic publication updates" section of README.md.
  ============================================================
*/

window.SITE_DATA = {

  /* ---------- Appearance ---------- */
  // Accent colour used for headings, buttons and links.
  // Try: "#5b2a86" (purple), "#1b6b4a" (green), "#8a3324" (brick),
  //      "#14507a" (blue), "#7a4a12" (bronze)
  accentColor: "#1b6b4a",

  /* ---------- Profile ---------- */
  name: "Dr Romit Seth",
  credentials: "PhD",
  title: "Postdoctoral Researcher",
  affiliation: "Plants for Human Health Institute, NC State University",
  location: "Kannapolis, NC, USA",
  tagline: "Plant Scientist — Integrative Plant Biology · Genomics · Multi-omics · Computational Biology",
  photo: "profile.jpg",          // replace profile.jpg with your own photo (keep the same filename)
  cvFile: "Romit_Seth_CV.pdf",   // replace this PDF with an updated CV (keep the same filename)

  bio: [
    "I am a plant scientist applying genomics, multi-omics, pangenomics and quantitative genetics to dissect the molecular basis of complex traits and develop genomics-enabled strategies for crop improvement and plant adaptation. My research integrates genomics, transcriptomics, metabolomics, high-throughput phenotyping and computational biology to investigate plant evolution, specialized metabolism, and responses to environmental change.",
    "At NC State University's Plants for Human Health Institute, my current research focuses on carrot genomics — including the carrot pangenome — anthocyanin biosynthesis, and population genomics, within multidisciplinary USDA-funded projects: USDA-NIFA AFRI award 2022-67013-36389 (enhancing carrot anthocyanin as a natural food colorant) and USDA-NIFA SCRI award 2022-51181-38321 (improving flavour, nutrition and production traits in carrot). I am also developing a crop-specific large language model framework integrating pangenome, transcriptome, metabolome and phenotypic data.",
    "I hold a PhD in Life Sciences (Biotechnology) from Guru Nanak Dev University, Amritsar (2014–2020), where my thesis addressed the genomics of self-incompatibility in tea. I have authored 30+ peer-reviewed publications, reviewed 80+ manuscripts, and serve as an Editorial Board Member of the International Journal of Molecular Sciences (Molecular Plant Sciences) and as a guest editor for special issues in Frontiers in Plant Science, Frontiers in Genetics, Current Issues in Molecular Biology, and the International Journal of Molecular Sciences."
  ],

  stats: [
    { value: "35", label: "Publications listed" },
    { value: "30+", label: "Peer-reviewed papers" },
    { value: "80+", label: "Manuscripts reviewed" },
    { value: "5+", label: "Years postdoctoral research" }
  ],

  researchInterests: [
    "Integrative Plant Biology",
    "Plant Genomics",
    "Pangenomics",
    "Functional Genomics",
    "Evolutionary & Population Genomics",
    "Multi-omics Integration",
    "Quantitative Genetics & GWAS",
    "Anthocyanin Biosynthesis & Specialized Metabolism",
    "Plant–Environment Interactions",
    "Plant Adaptation & Stress Biology",
    "High-Throughput Phenotyping",
    "Bioinformatics & Computational Biology",
    "Genomics-Enabled Crop Improvement"
  ],

  /* ---------- Profile & social links (exactly these 16) ---------- */
  /* Permanent emails (Gmail, Yahoo) first; the NC State address is
     institutional and may change when Romit changes university. */
  links: [
    { label: "Gmail", url: "mailto:romitseth18@gmail.com" },
    { label: "Yahoo", url: "mailto:romit_seth18@yahoo.com" },
    { label: "NC State Email", url: "mailto:rseth2@ncsu.edu" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/dr-romit-seth-4268a7a3" },
    { label: "ORCID", url: "https://orcid.org/0000-0003-3472-1394" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=We7W9EgAAAAJ&hl=en" },
    { label: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=57190424912" },
    { label: "Web of Science", url: "https://www.webofscience.com/wos/author/record/Q-2516-2017" },
    { label: "GitHub", url: "https://github.com/romitseth18" },
    { label: "ResearchGate", url: "https://www.researchgate.net/profile/Romit-Seth" },
    { label: "PHHI Profile", url: "https://plantsforhumanhealth.ncsu.edu/people/romit-seth/" },
    { label: "Frontiers Loop", url: "https://loop.frontiersin.org/people/385163/bio" },
    { label: "Academia.edu", url: "https://ncsu.academia.edu/RomitSeth" },
    { label: "X / Twitter", url: "https://x.com/romit_seth18" },
    { label: "Facebook", url: "https://www.facebook.com/romit.seth.7" },
    { label: "YouTube", url: "https://www.youtube.com/@phytodecoder" }
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      role: "Postdoctoral Research Scholar",
      org: "Plants for Human Health Institute, NC State University, Kannapolis, NC, USA",
      period: "July 2022 – Present",
      detail: "Carrot pangenome, genomic diversity, GWAS, transcriptomics and metabolomics of anthocyanin and nutritional-quality traits. USDA-NIFA AFRI 2022-67013-36389 and SCRI 2022-51181-38321."
    },
    {
      role: "Senior Project Associate",
      org: "CSIR–Institute of Himalayan Bioresource Technology, Palampur, India",
      period: "March 2021 – June 2022",
      detail: "Next-generation genomics for genetic improvement of Stevia rebaudiana (CSIR MLP 0161)."
    },
    {
      role: "Research Fellow",
      org: "CSK Himachal Pradesh Agricultural University, Palampur, India",
      period: "October 2018 – March 2021",
      detail: "Genetic control of cold acclimatization in chickpea anthers; high-tech bamboo nursery under the National Bamboo Mission."
    },
    {
      role: "Junior / Senior Research Fellow",
      org: "CSIR–Institute of Himalayan Bioresource Technology, Palampur, India",
      period: "May 2013 – October 2018",
      detail: "Tea genomics: sequence-based markers, self-incompatibility, reproductive biology and stress tolerance (DBT GAP-0149, GAP-0197)."
    }
  ],

  /* ---------- Education ---------- */
  education: [
    { degree: "PhD, Life Sciences (Biotechnology)", org: "Guru Nanak Dev University, Amritsar, India", period: "2014 – 2020", detail: "Thesis: next-generation genome studies for dissection of self-incompatibility in tea." },
    { degree: "MSc, Biotechnology", org: "CSJM University, Kanpur, India", period: "2010 – 2012", detail: "" },
    { degree: "BSc, Biology and Chemistry", org: "DAV College, CSJM Kanpur University, Kanpur, India", period: "2007 – 2010", detail: "" }
  ],

  /* ---------- Skills ---------- */
  skills: [
    { heading: "Genomics & statistical genetics", items: "Whole-genome sequencing and assembly; pangenome construction and comparative genomics; variant and structural-variant analysis; RNA-seq and transcriptomics; GWAS; population genomics; quantitative genetics; multi-omics integration and network analysis." },
    { heading: "Computational biology & AI", items: "Python, R, Perl, C/C++, Bash; bioinformatics workflows and HPC/Linux environments; machine learning (Random Forest, PLSR, neural networks); predictive modelling and spectral (FT-NIR) phenotyping; crop-specific LLM frameworks integrating genomic, transcriptomic, metabolomic and phenotypic data." },
    { heading: "Experimental plant biology", items: "Plant developmental and abiotic-stress physiology; molecular biology and functional genomics; DNA/RNA extraction, library preparation and NGS workflows; gene cloning, heterologous expression, protein localization and enzyme assays; qRT-PCR; molecular marker development; field experimentation and phenotyping." },
    { heading: "Instrumentation", items: "Illumina NovaSeq and GAIIx; PacBio RS II; Applied Biosystems 3730xl; bright-field, fluorescence and confocal laser scanning microscopy." }
  ],

  /* ---------- Editorial & peer review ---------- */
  editorial: [
    "Editorial Board Member, International Journal of Molecular Sciences (MDPI) — Molecular Plant Sciences section.",
    "Topic Advisory Panel Member, International Journal of Molecular Sciences.",
    "Guest Editor, Frontiers in Plant Science — “Integrating Specialized Metabolite Regulation With Plant Abiotic Stress Responses: Beyond Descriptive Patterns.”",
    "Guest Editor, Frontiers in Genetics — “Epigenetic and Gene Regulation Underlying Crosstalk in Plant Development and Stress Responses.”",
    "Guest Editor, Current Issues in Molecular Biology (MDPI) — “Molecular Mechanisms and Omics Approaches in Plant Stress Tolerance.”",
    "Guest Editor, International Journal of Molecular Sciences — “Multi-Omics and AI-Driven Discovery of Abiotic Stress Resilience in Crops.”",
    "Peer reviewer for 80+ manuscripts, including Scientific Reports, Horticulture Research, Scientific Data, Environmental and Experimental Botany, Genomics, Industrial Crops and Products, BMC Plant Biology, BMC Genomics, Frontiers in Plant Science, Frontiers in Genetics, and PLOS ONE."
  ],

  /* ---------- Selected talks ---------- */
  talks: [
    { title: "Genome-Wide Association Analysis Reveals Key Loci Controlling Anthocyanin and Phenolic Acid Biosynthesis in Purple Carrot (Daucus carota L.)", venue: "33rd Plant and Animal Genome Conference (PAG), San Diego", year: 2026 },
    { title: "Recent Advance Toward a Carrot Chromosome-Scale Pangenome", venue: "42nd International Carrot Conference, Bakersfield, California", year: 2026 },
    { title: "Leveraging NIR Spectroscopy to Enhance Anthocyanin and Phenolic Acid Phenotyping in Purple Carrots", venue: "32nd Plant and Animal Genome Conference (PAG), San Diego", year: 2025 },
    { title: "Dissecting the Genetic Basis of Anthocyanin and Phenolic Variability in Carrots Using a GWAS Approach", venue: "Plant Genomics and Biocontrol Congress, Raleigh, NC", year: 2024 },
    { title: "Elucidation of Heat Stress Associated Transcriptional Network Imputing Thermotolerance in Tea", venue: "Plant and Animal Genome Conference XXIX, San Diego", year: 2022 }
  ],

  /* ---------- Awards & memberships ---------- */
  awards: [
    "International Young Scientist Best Researcher Award (2022)",
    "Young Researcher Award, InSc Institute of Scholars (2022)",
    "Best Oral Presentation, 5th Seminar Student Series, CSIR-IHBT (2021)",
    "Sigma Xi",
    "American Society of Plant Biologists (ASPB) / Plantae",
    "North American Forest Genetics Society (NAFGS)",
    "The RNA Society",
    "CSIR-NET (National Eligibility Test), 2012 and 2014"
  ],

  /*
    ---------- Certificates ----------
    Each entry: name, issuer, date, and file.
    When you have a certificate file, put it in the
    certificates/ folder of this repository and set file to
    its path, e.g. file: "certificates/csir-net-2014.pdf".
    A "View certificate" link then appears automatically.
    Leave file as "" until the file is uploaded.
  */
  certificates: [
    { name: "AMD AI Developer", issuer: "AMD", date: "Dec 2026", file: "certificates/amd-ai-developer-2026.pdf" },
    { name: "NC State Data Security Training", issuer: "NC State University", date: "Oct 2025", file: "certificates/nc-state-data-security-2025-2026.png" },
    { name: "NC State Data Security Training", issuer: "NC State University", date: "Oct 2024", file: "certificates/nc-state-data-security-2024-2025.png" },
    { name: "Certificate of Reviewing — Environmental and Experimental Botany", issuer: "Elsevier", date: "Jan 2024", file: "" },
    { name: "NC State Data Security Training", issuer: "NC State University", date: "Nov 2023", file: "certificates/nc-state-data-security-2023-2024.png" },
    { name: "Certificate of Reviewing — Industrial Crops and Products", issuer: "Elsevier", date: "Sep 2023", file: "" },
    { name: "Certificate of Reviewing — South African Journal of Botany", issuer: "Elsevier", date: "Sep 2023", file: "" },
    { name: "Certificate of Reviewing — Genomics", issuer: "Elsevier", date: "Jul 2023", file: "" },
    { name: "Sigma Xi Membership", issuer: "Sigma Xi, The Scientific Research Honor Society", date: "Jun 2023", file: "certificates/sigma-xi-membership-certificate.jpg" },
    { name: "Chemical Hygiene Plan", issuer: "NC State University", date: "Jan 2023", file: "" },
    { name: "Lab Biological Safety", issuer: "NC State University", date: "Jan 2023", file: "" },
    { name: "Best Researcher Award", issuer: "Science Father & International Young Scientist Award", date: "Dec 2022", file: "https://www.youtube.com/watch?v=Nb-rr1NQZjM" },
    { name: "NC State Data Security Training", issuer: "NC State University", date: "Nov 2022", file: "certificates/nc-state-data-security-2022-2023.png" },
    { name: "Young Researcher Award", issuer: "Institute of Scholars (InSc)", date: "May 2022", file: "" },
    { name: "Oral Presentation Award — 5th Seminar Student Series", issuer: "CSIR-Institute of Himalayan Bioresource Technology", date: "Sep 2021", file: "" },
    { name: "Certificate of Reviewing — Journal of Functional Foods", issuer: "Elsevier", date: "May 2021", file: "" },
    { name: "Certificate of Poster Presentation — International Symposium on Advances in Plant Biotechnology", issuer: "ICAR-IIAB", date: "Apr 2021", file: "" },
    { name: "Certificate of Reviewing — PLOS ONE", issuer: "PLOS", date: "Feb 2021", file: "" },
    { name: "Certificate of Reviewing — Informatics in Medicine Unlocked", issuer: "Elsevier", date: "Oct 2020", file: "" },
    { name: "Reviewer — International Journal of Genetics and Genomics", issuer: "Science Publishing Group", date: "Jul 2019", file: "" },
    { name: "Bioinformatics Tools and Its Applications in Agriculture", issuer: "CSK Himachal Pradesh Agricultural University, Palampur", date: "Feb 2019", file: "" },
    { name: "Certificate of Poster Presentation — Har Gobind Khorana Symposium", issuer: "", date: "Dec 2017", file: "" },
    { name: "Illumina NovaSeq Sequencing Training Program", issuer: "Illumina, Inc.", date: "Sep 2017", file: "certificates/illumina-novaseq-2017.jpg" },
    { name: "Post-transcriptional Control of Gene Expression in Eukaryotes", issuer: "Global Initiative for Academic Network Programme (MHRD, Govt. of India)", date: "Feb 2017", file: "" },
    { name: "Next Generation Sequencing Data Analysis", issuer: "Bionivid Technology Pvt. Ltd.", date: "Dec 2015", file: "" },
    { name: "Certificate of Poster Presentation — 3rd International Plant Physiology Congress", issuer: "", date: "Dec 2015", file: "" },
    { name: "CSIR-NET — National Eligibility Test", issuer: "Council of Scientific & Industrial Research", date: "Jun 2014", file: "" },
    { name: "Scientific and Technical Workshop on Animal Experimentation", issuer: "HYGIA Institute of Pharmaceutical Education & Research", date: "Apr 2013", file: "" },
    { name: "CSIR-NET — National Eligibility Test", issuer: "Council of Scientific & Industrial Research", date: "Jun 2012", file: "" },
    { name: "UP-CET PhD-2012", issuer: "Dr. Ram Manohar Lohia Avadh University", date: "Jun 2012", file: "" }
  ],

  /*
    ---------- Automatic publication updates (ORCID sync) ----------
    A weekly GitHub Action checks your ORCID record (and OpenAlex)
    and refreshes publications-auto.json. The page then ADDS any
    genuinely new papers from that file to your manual list below.
    Manual entries always win: auto-sync never edits or removes
    anything you typed here, and a paper already in your manual
    list is never duplicated.

    You can control it here:
    - enabled: set to false to turn auto-sync off completely
      (only your manual list below will show).
    - hideTitles: papers the sync found that you do NOT want shown.
      Add the DOI or the exact title in quotes, e.g.
        hideTitles: ["10.1234/example.doi", "A title to hide"],
    - overrides: fix fields of an auto-added paper without editing
      the generated file. Key by DOI (or exact title), e.g.
        overrides: {
          "10.1234/example.doi": { journal: "Correct Journal", featured: true }
        },
    To make an auto-added paper permanent / fully yours, just copy
    it into the manual publications list below — the auto copy will
    then be recognised as a duplicate and skipped.
  */
  autoSync: {
    enabled: true,
    orcid: "0000-0003-3472-1394",
    hideTitles: [],
    overrides: {}
  },

  /*
    ---------- Publications (35, as listed on the CV) ----------
    This is your hand-curated baseline. Fields: authors, year,
    title, journal, link (DOI or publisher link, leave "" if
    none), featured (true = selected highlight).
  */
  publications: [
    { authors: "Seth, R., Fiecke, C., Ma, G., Perkins-Veazie, P., Cavagnaro, P., Ferruzzi, M. G., & Iorizzo, M.", year: 2025, title: "Characterization of anthocyanins, phenolics, and flavonoids in a global carrot collection through application of chemometrics and FT-NIR spectroscopy", journal: "Food Chemistry: X, 29", link: "https://doi.org/10.1016/j.fochx.2025.102807", featured: true },
    { authors: "Coe, K., Bostan, H., Rolling, W., Turner-Hissong, S., Macko-Podgórni, A., Senalik, D., Liu, S., Seth, R., Curaba, J., Mengist, M. F., Grzebelus, D., Van Deynze, A., Dawson, J., Ellison, S., Simon, P., & Iorizzo, M.", year: 2023, title: "Population genomics identifies genetic signatures of carrot domestication and improvement and uncovers the origin of high-carotenoid orange carrots", journal: "Nature Plants", link: "https://doi.org/10.1038/s41477-023-01526-6", featured: true },
    { authors: "Milenkovic, D., Seth, R., Sweet, M. G., Iglesias Carres, L., & Neilson, A. P.", year: 2026, title: "Genetic variants modulate effects of EGCG on adiposity and insulinemia in Diversity Outbred mice", journal: "Food & Function", link: "https://doi.org/10.1039/D6FO00791K", featured: false },
    { authors: "Mengist, M. F., Seth, R., & Iorizzo, M.", year: 2026, title: "Integrative multi-omics reveals tissue-specific postharvest changes in blueberry fruit", journal: "Journal of Agricultural and Food Chemistry", link: "https://doi.org/10.1021/acs.jafc.6c13073", featured: false },
    { authors: "Seth, R., Maritim, T. K., Parmar, R., & Sharma, R. K.", year: 2021, title: "Underpinning the molecular programming attributing heat stress associated thermotolerance in tea (Camellia sinensis (L.) O. Kuntze)", journal: "Horticulture Research, 8(1), 99", link: "https://doi.org/10.1038/s41438-021-00532-z", featured: true },
    { authors: "Seth, R., Bhandawat, A., Parmar, R., Singh, P., Kumar, S., & Sharma, R. K.", year: 2019, title: "Global transcriptional insights of pollen–pistil interactions commencing self-incompatibility and fertilization in tea [Camellia sinensis (L.) O. Kuntze]", journal: "International Journal of Molecular Sciences, 20, 539", link: "https://doi.org/10.3390/ijms20030539", featured: true },
    { authors: "Seth, R., Devi, A., Dolkar, P., Parmar, R., Sharma, S., Sharma, B., Dhyani, P., Stobdan, T., & Sharma, R. K.", year: 2025, title: "Unveiling transcriptional regulation underpinning chilling and frost stress response in Trans-Himalayan Hippophae tibetana L.", journal: "Plant Molecular Biology, 115(4), 1–17", link: "https://doi.org/10.1007/s11103-025-01619-0", featured: false },
    { authors: "Seth, R., Bhandawat, A., Maritim, T. K., & Sharma, R. K.", year: 2023, title: "Next-gen approaches to understand plant–microbe interactions providing abiotic stress tolerance in plants", journal: "Microbial Based Land Restoration Handbook, Vol. 1 (CRC Press), 59–72", link: "https://doi.org/10.1201/9781003147091-4", featured: false },
    { authors: "Seth, R., Devi, A., Sharma, B., Masand, M., Singh, G., Pal, P., Holkar, A., Sharma, S., Sharma, V., Negi, S., & Sharma, R. K.", year: 2022, title: "An integrative transcriptional network revealed spatial molecular interplay underlying alantolactone and inulin biosynthesis in Inula racemosa Hook f.", journal: "International Journal of Molecular Sciences, 23, 11213", link: "https://doi.org/10.3390/ijms231911213", featured: false },
    { authors: "Seth, R., Iorizzo, M., Maritim, T. K., & Sharma, R. K.", year: 2024, title: "Epigenetic and gene regulation underlying crosstalk in plant development and stress responses", journal: "Frontiers in Genetics, 15, 1427102", link: "https://doi.org/10.3389/fgene.2024.1427102", featured: false },
    { authors: "Seth, R.", year: 2019, title: "Next generation genome studies for dissection of self-incompatibility in tea (doctoral thesis)", journal: "Guru Nanak Dev University", link: "http://hdl.handle.net/10603/365171", featured: false },
    { authors: "Sharma, B., Seth, R., Thakur, S., Parmar, R., Masand, M., Devi, A., Singh, G., Dhyani, P., Choudhary, S., & Sharma, R. K.", year: 2021, title: "Genome-wide transcriptional analysis unveils the molecular basis of organ-specific expression of isosteroidal alkaloid biosynthesis in critically endangered Fritillaria roylei Hook.", journal: "Phytochemistry, 187, 112772", link: "https://doi.org/10.1016/j.phytochem.2021.112772", featured: false },
    { authors: "Majeed, A., Seth, R., Sharma, B., Devi, A., Sharma, S., Masand, M., Rahim, M. S., Verma, N., Kumar, D., & Sharma, R. K.", year: 2025, title: "Deep transcriptome and metabolome analysis to dissect untapped spatial dynamics of specialized metabolism in Saussurea costus (Falc.) Lipsch.", journal: "Functional & Integrative Genomics, 25(1), 46", link: "https://doi.org/10.1007/s10142-025-01549-6", featured: false },
    { authors: "Devi, A., Seth, R., Masand, M., Singh, G., Holkar, A., Sharma, S., Singh, A., & Sharma, R. K.", year: 2022, title: "Spatial genomic resource reveals molecular insights into key bioactive-metabolite biosynthesis in endangered Angelica glauca Edgew.", journal: "International Journal of Molecular Sciences, 23, 11064", link: "https://doi.org/10.3390/ijms231911064", featured: false },
    { authors: "Maritim, T., Seth, R., Parmar, R., & Sharma, R. K.", year: 2020, title: "Multiple-genotypes transcriptional analysis revealed candidate genes and nucleotide variants for improvement of quality characteristics in tea (Camellia sinensis (L.) O. Kuntze)", journal: "Genomics", link: "https://doi.org/10.1016/j.ygeno.2020.12.020", featured: false },
    { authors: "Parmar, R., Seth, R., & Sharma, R. K.", year: 2022, title: "Genome-wide identification and characterization of functionally relevant microsatellite markers from transcription factor genes of tea (Camellia sinensis (L.) O. Kuntze)", journal: "Scientific Reports, 12, 201", link: "https://doi.org/10.1038/s41598-021-03848-x", featured: false },
    { authors: "Parmar, R., Seth, R., Singh, P., Singh, G., Kumar, S., & Sharma, R. K.", year: 2019, title: "Transcriptional profiling of contrasting genotypes revealed key candidates and nucleotide variations for drought dissection in Camellia sinensis (L.) O. Kuntze", journal: "Scientific Reports, 9, 7487", link: "https://doi.org/10.1038/s41598-019-43925-w", featured: false },
    { authors: "Maritim, T., Seth, R., Holkar, A., & Sharma, R. K.", year: 2023, title: "Population genomics and genomics-assisted trait improvement in tea (Camellia sinensis (L.) O. Kuntze)", journal: "Springer, 1–33", link: "https://doi.org/10.1007/13836_2023_108", featured: false },
    { authors: "Mondal, K., Seth, R., Rathour, R., & Sharma, K. D.", year: 2025, title: "Alterations in starch, sucrose, and abscisic acid metabolism under drought stress in contrasting genotypes of chickpea", journal: "Journal of Biosciences, 50, 46", link: "https://doi.org/10.1007/s12038-025-00515-5", featured: false },
    { authors: "Mengist, M. F., Abid, M. A., Grace, M. H., Seth, R., Bassil, N., Kay, C. D., Dare, A. P., Chagné, D., Espley, R. V., Neilson, A., Lila, M. A., & Iorizzo, M.", year: 2025, title: "Identification and functional characterization of BAHD acyltransferases associated with anthocyanin acylation in blueberry", journal: "Horticulture Research, 12(5)", link: "https://doi.org/10.1093/hr/uhaf041", featured: false },
    { authors: "Maritim, T. K., Masand, M., Seth, R., & Sharma, R. K.", year: 2021, title: "Transcriptional analysis reveals key insights into seasonal induced anthocyanin degradation and leaf color transition in purple tea (Camellia sinensis (L.) O. Kuntze)", journal: "Scientific Reports, 11, 1244", link: "https://doi.org/10.1038/s41598-020-80437-4", featured: false },
    { authors: "Singh, G., Singh, G., Seth, R., Parmar, R., Singh, P., Singh, V., Kumar, S., & Sharma, R. K.", year: 2019, title: "Functional annotation and characterization of hypothetical protein involved in blister blight tolerance in tea (Camellia sinensis (L.) O. Kuntze)", journal: "Journal of Plant Biochemistry and Biotechnology, 1–13", link: "https://doi.org/10.1007/s13562-019-00492-5", featured: false },
    { authors: "Jayaswall, K., Mahajan, P., Singh, G., Parmar, R., Seth, R., Raina, A., Swarnkar, M. K., Singh, A. K., Shankar, R., & Sharma, R. K.", year: 2016, title: "Transcriptome analysis reveals candidate genes involved in blister blight defense in tea (Camellia sinensis (L.) Kuntze)", journal: "Scientific Reports, 6", link: "https://doi.org/10.1038/srep30412", featured: false },
    { authors: "Iorizzo, M., Coe, K., Bostan, H., Rolling, W., Turner-Hissong, S., Macko-Podgórni, A., Senalik, D., Seth, R., Curaba, J., Mengist, M. F., & Grzebelus, D.", year: 2023, title: "Recent advances in characterizing the carrot genome", journal: "III International Symposium on Carrot and Other Apiaceae, 1393, 153–162", link: "https://doi.org/10.17660/actahortic.2024.1393.20", featured: false },
    { authors: "Jayaswall, K., Sagar, R., Jayaswal, D., Kumar, A., Singh, S. P., Seth, R., Sharma, H., Kumar, D., Mahajan, V., Kumar, S., & Singh, M.", year: 2024, title: "Development of Allium cepa potential intron polymorphism markers for molecular breeding of Alliums", journal: "South African Journal of Botany, 164, 209–220", link: "https://doi.org/10.1016/j.sajb.2023.11.050", featured: false },
    { authors: "Pal, P., Masand, M., Sharma, S., Seth, R., Singh, G., Singh, S., Kumar, A., & Sharma, R. K.", year: 2023, title: "Genome-wide transcriptional profiling and physiological investigation elucidating the molecular mechanism of multiple abiotic stress response in Stevia rebaudiana Bertoni", journal: "Scientific Reports, 13, 1–19", link: "https://doi.org/10.1038/s41598-023-46000-7", featured: false },
    { authors: "Kiran, A., Sharma, P. N., Awasthi, R., Nayyar, H., Seth, R., Chandel, S. C., Siddique, K. H. M., Zinta, G., & Sharma, K. D.", year: 2021, title: "Disruption of carbohydrate and proline metabolism in anthers under low temperature causes pollen sterility in chickpea", journal: "Environmental and Experimental Botany", link: "https://doi.org/10.1016/j.envexpbot.2021.104500", featured: false },
    { authors: "Singh, G., Pal, P., Masand, M., Seth, R., Kumar, A., Singh, S., & Sharma, R. K.", year: 2020, title: "Comparative transcriptome analysis revealed gamma-irradiation mediated disruption of floral integrator gene(s) leading to prolonged vegetative phase in Stevia rebaudiana Bertoni", journal: "Plant Physiology and Biochemistry", link: "https://doi.org/10.1016/j.plaphy.2020.01.004", featured: false },
    { authors: "Bhandawat, A., Sharma, V., Singh, P., Seth, R., Nag, A., Kaur, J., & Sharma, R. K.", year: 2019, title: "Discovery and utilization of EST-SSR marker resource for genetic diversity and population structure analyses of a subtropical bamboo, Dendrocalamus hamiltonii", journal: "Biochemical Genetics, 1–21", link: "https://doi.org/10.1007/s10528-019-09914-4", featured: false },
    { authors: "Bhandawat, A., Singh, G., Seth, R., Singh, P., & Sharma, R. K.", year: 2016, title: "Genome-wide transcriptional profiling to elucidate key candidates involved in bud burst and rattling growth in a subtropical bamboo (Dendrocalamus hamiltonii)", journal: "Frontiers in Plant Science, 7", link: "https://doi.org/10.3389/fpls.2016.02038", featured: false },
    { authors: "Nag, A., Choudhary, S., Masand, M., Parmar, R., Bhandawat, A., Seth, R., Singh, G., Dhyani, P., & Sharma, R. K.", year: 2020, title: "Spatial transcriptional dynamics of geographically separated genotypes revealed key regulators of podophyllotoxin biosynthesis in Podophyllum hexandrum", journal: "Industrial Crops and Products, 147, 112247", link: "https://doi.org/10.1016/j.indcrop.2020.112247", featured: false },
    { authors: "Dhyani, P., Sharma, B., Singh, P., Masand, M., Seth, R., & Sharma, R. K.", year: 2020, title: "Genome-wide discovery of microsatellite markers and population genetic diversity inferences revealed high anthropogenic pressure on endemic populations of Trillium govanianum", journal: "Industrial Crops and Products, 154, 112698", link: "https://doi.org/10.1016/j.indcrop.2020.112698", featured: false },
    { authors: "Singh, P., Singh, G., Bhandawat, A., Singh, G., Parmar, R., Seth, R., & Sharma, R. K.", year: 2017, title: "Spatial transcriptome analysis provides insights of key gene(s) involved in steroidal saponin biosynthesis in medicinally important herb Trillium govanianum", journal: "Scientific Reports, 7", link: "https://doi.org/10.1038/srep45295", featured: false },
    { authors: "Maurya, V., Singh, N., Sharma, A., Seth, R., Sharma, R. K., & Kumar, R.", year: 2026, title: "Omics approaches in secondary metabolite pathways of plants", journal: "Novel Bioproducts through Metabolic Engineering of Secondary Metabolites (Academic Press), 227–248", link: "https://doi.org/10.1016/b978-0-443-40529-7.00012-3", featured: false },
    { authors: "Bhagat, N., Sharma, T., Maurya, V., Sharma, A., Seth, R., Kaur, I., Reddy, A. H., & Kumar, R.", year: 2026, title: "Nature's nutraceuticals: harvesting health from fruits and vegetables", journal: "Novel Bioproducts through Metabolic Engineering of Secondary Metabolites (Academic Press), 115–128", link: "https://doi.org/10.1016/b978-0-443-40529-7.00018-4", featured: false }
  ]
};
