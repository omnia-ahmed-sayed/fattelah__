const sheetId = "11R1RSHVerSQHiKwxIrbv1PSunCLU9VOPY-RflWz8e1I";
const sheetName = "Hero"; 
const heroElement = document.querySelector('.hero');

fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?sheet=${sheetName}`)
  .then(res => res.text())
  .then(data => {
    const json = JSON.parse(data.substring(47, data.length - 2));
    const rows = json.table.rows;

    // العمود الثاني فيه رابط الصورة (c[1])
    const heroLink = rows[0]?.c[1]?.v; 

    if (heroLink) {
      heroElement.style.backgroundImage = `url('${heroLink}')`;
    } else {
      console.warn("Hero image link not found in sheet!");
    }
  })
  .catch(err => console.error("Error loading hero image:", err));
