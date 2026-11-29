// Original Used-books marketplace case study and presentation, in source order.
const usedBooksSlideTitles = [
  "Context on the Indian used-book market",
  "Research section divider",
  "Survey learnings for buyers",
  "Survey learnings for sellers",
  "User interview learnings",
  "Main pain points",
  "Market understanding section divider",
  "Buyer persona for Lakshmi",
  "Buyer persona for Perumal",
  "Seller persona for R Ghosh",
  "Seller persona for Malini",
  "Market sizing estimate",
  "Direct and indirect competitors",
  "Feature comparison for BookChor, Pustak Kosh, and Quikr",
  "Marketplace business model canvas",
  "Solution section divider",
  "Mobile marketplace solution diagram",
  "High-level solution diagram showing platform and partner services",
  "Challenges and assumptions about scope",
  "Buyer and seller needs",
  "MoSCoW feature prioritization",
  "Buyer user flow",
  "Seller user flow",
  "Information architecture diagram",
  "Wireframes section divider",
  "Login and sign-up screens",
  "Home screen",
  "Search and advanced search screens",
  "Product screen",
  "Chat screen",
  "Cart, checkout, and bookmark screens",
  "Seller listing screens",
  "User account screen"
];

const usedBooksCase = {
  title: "Design a mobile app that allows users to easily buy and sell USED books",
  tags: ["Customer Journey", "Metrics", "Prioritization", "User Persona", "Wireframe"],
  sections: [
    {
      id: "block-3361f744e0c3422fa3553122d00cf22c",
      title: "Problem Statement",
      html: `<p>Design a mobile app that allows users to easily buy and sell USED books.</p>`
    },
    {
      id: "block-92c4e568f5d74bc2b00ff6544792f516",
      title: "Problem Dissection",
      subsections: [
        { id: "block-7805af1bbe0f4e07a6425fcae83b36e7", title: "1. Research" },
        { id: "block-cbe6c542746f4f828dcf1bfb95819cb9", title: "2. Market Understanding" },
        { id: "block-b88cd98864a145a0b8ce7bb7949e80a0", title: "3. Solution Brainstorming" },
        { id: "block-f154f6e0353f4f0c99af424446db980d", title: "4. Wireframes" },
        { id: "used-books-slides", title: "Original slides" }
      ],
      html: `
        <h3 id="block-7805af1bbe0f4e07a6425fcae83b36e7">1. Research</h3>
        <ol>
          <li>Survey</li>
          <li>User Interview</li>
          <li>Main Pain Points</li>
        </ol>
        <h3 id="block-cbe6c542746f4f828dcf1bfb95819cb9">2. Market Understanding</h3>
        <ol>
          <li>Customer Persona</li>
          <li>Market Sizing</li>
          <li>Competitive Analysis</li>
          <li>Business Model Canvas (Market Place model)</li>
        </ol>
        <h3 id="block-b88cd98864a145a0b8ce7bb7949e80a0">3. Solution Brainstorming</h3>
        <ol>
          <li>Solution Diagram</li>
          <li>High level Solution Diagram</li>
          <li>Challenges &amp; Assumptions</li>
          <li>Needs of the Users</li>
          <li>Prioritization -MoSCoW Technique</li>
          <li>User flow</li>
          <li>Information architecture</li>
        </ol>
        <h3 id="block-f154f6e0353f4f0c99af424446db980d">4. Wireframes</h3>
        <ol>
          <li>Login &amp; Sign up</li>
          <li>Home screen</li>
          <li>Search &amp; advanced search</li>
          <li>Product screen</li>
          <li>Chat screen</li>
          <li>Cart &amp; check out page</li>
          <li>Bookmark page</li>
          <li>Seller’s listing process screens</li>
          <li>User account screen</li>
        </ol>
        <div id="used-books-slides" class="case-source-slides" role="group" aria-label="Original slides">
          ${usedBooksSlideTitles.map((title, index) => {
            const number = String(index + 1).padStart(2, "0");
            const src = `assets/used-books-marketplace/slide-${number}.png`;
            return `<figure class="case-source-figure">
              <a href="${src}" target="_blank" rel="noopener" aria-label="Open slide ${index + 1} at full size in a new tab. ${title}">
                <img src="${src}" alt="${title}" width="1280" height="720" loading="lazy" decoding="async">
              </a>
            </figure>`;
          }).join("\n")}
        </div>
        <p>Thanks for Reading. I am open to feedback or answering any queries. Feel free to reach out to me on <a href="https://www.linkedin.com/in/naveen521/">Linkedin</a></p>
        <p>With 💜 &amp; 💡</p>
        <p>Naveen</p>
      `
    }
  ]
};
