const PAPER_ROOT='https://pmt.physicsandmathstutor.com/download/Admissions/STEP/';
const REPORT_ROOT=PAPER_ROOT+'Solutions-and-Reports/';
const BX='https://gisfresh.me/beyond/#';
const TECHNIQUES=[
 ['','Choose a technique',''],
 ['proof','Proof & induction','pf-2-1'],
 ['algebra','Equations & algebraic structure','la-1-2'],
 ['calculus','Differentiation & curve sketching','c1-4-6'],
 ['integrals','Integration & reduction formulas','c2-1-2'],
 ['sequences','Sequences & limits','c2-5-2'],
 ['series','Series & recurrences','c2-5-4'],
 ['geometry','Vectors & geometry','la-1-1'],
 ['matrices','Matrices & transformations','la-2-1'],
 ['complex','Complex numbers','cx-1-1'],
 ['trig','Trigonometry & inverse functions','c1-1-3'],
 ['de','Differential equations','de-1-1'],
 ['mechanics','Mechanics & forces','cm-1-1'],
 ['energy','Energy & motion','cm-1-2'],
 ['probability','Probability & expectation','pr-2-1'],
 ['conditional','Conditional probability','pr-1-2'],
 ['statistics','Distributions & statistics','pr-3-1'],
 ['counting','Combinatorics & counting','gc-2-1'],
 ['number','Number theory','nt-1-2'],
 ['analysis','Rigorous analysis','ra-2-2']
];
const CAMBRIDGE_WORKED={
 '2019-2':'STEP2_2019_Mock.pdf','2019-3':'STEP3_2019_Mock_0.pdf',
 '2020-2':'STEP_2_2020_Mock.pdf','2020-3':'STEP_3_2020_Mock.pdf',
 '2021-2':'STEP_2_2021_Mock_0.pdf','2021-3':'STEP_3_2021_Mock.pdf',
 '2022-2':'2022STEP2Mock_0.pdf','2022-3':'2022STEP3Mock.pdf'
};
const PAPERS=[];
for(let year=2015;year<=2022;year++)for(let paper=year<2020?1:2;paper<=3;paper++){
 const id=year+'-'+paper,stem=year+'%20STEP%20'+paper,base=year<=2017?String(year):stem;
 const count=year<2019?13:paper===1?11:12;
 const resources=[];
 if(year<2022) resources.push([year===2021?'Official mark scheme':'Worked solutions',REPORT_ROOT+base+'%20Solutions.pdf']);
 if(year<=2019) resources.push(['Official mark scheme',REPORT_ROOT+base+'%20Mark%20Scheme.pdf']);
 if(year===2022) resources.push(['Report & mark scheme',REPORT_ROOT+base+'%20Examiners%27%20Report%20and%20Mark%20Scheme.pdf']);
 else resources.push(['Examiner report',REPORT_ROOT+base+(id==='2019-1'?"%20Examiners'%20Report.pdf":"%20Examiners%27%20Report.pdf")]);
 if(CAMBRIDGE_WORKED[id])resources.push(['Cambridge worked paper','https://step.maths.org/sites/default/files/2023-06/'+CAMBRIDGE_WORKED[id]]);
 PAPERS.push({id,year,paper,count,url:PAPER_ROOT+'Papers/'+stem+'.pdf',resources});
}
function sectionOf(p,q){
 if(q<=8)return 'Pure Mathematics';
 if(p.year===2019&&p.paper===1)return 'Applied Mathematics';
 return q<=(p.year<2019?11:10)?'Mechanics':'Probability / Statistics';
}
// Public educational video links indexed by the creators' own listing. Playback is optional
// and depends on YouTube/creator embed settings; no video media is copied.
const VIDEO_SOLUTIONS={
 '2018-1-1':['Zg87_cOdUXg','Mathsaurus'],'2018-1-2':['8zgAvCqRs9s','Mathsaurus'],
 '2018-1-3':['sSX3kXIpP_4','Mathsaurus'],'2018-1-4':['xS3edNGstQc','Mathsaurus'],
 '2018-1-5':['JT60pwjnjzo','Mathsaurus'],'2018-1-6':['xpg3H6CqI2A','Mathsaurus'],
 '2018-1-7':['trIZEvm9Dfs','Mathsaurus'],'2018-1-8':['NRYChRHGqoI','Mathsaurus'],
 '2018-1-9':['HltxSijLPGM','Mathsaurus'],'2018-1-12':['csF9x3AW8PA','Mathsaurus'],
 '2018-1-13':['IT8RUMT3ZbU','Mathsaurus'],'2016-1-1':['7zEQMKnQTxY','Mathsaurus'],
 '2016-1-2':['WjmX31yFPqQ','Mathsaurus'],'2016-1-12':['C4FBCUuA7ZE','Mathsaurus'],
 '2016-1-13':['YKjQ2RTfltU','Mathsaurus'],'2019-2-1':['s-luwikX5AA','Mathsaurus'],
 '2019-2-2':['PV37SDQq4YY','Mathsaurus'],'2019-2-11':['pmVC4BBEreA','Mathsaurus'],
 '2017-2-12':['YqQsxLWLPzU','Mathsaurus'],'2021-3-11':['eRlasgRqNkM','Mathsaurus'],
 '2015-3-2':['Uq3unQaAdKE','Mathematics at Cambridge'],
 '2022-3-11':['hJD8SCojvx0','Square Root Maths']
};

PAPERS.push({"id": "2023-2", "year": 2023, "paper": 2, "count": 12, "url": "https://www.azimtutors.org/__l5e/assets-v1/a679d4fc-3985-468b-bb4e-1cee91575ccd/STEP-STEP-2023-STEP-2-Question-paper.pdf", "resources": [["Report & mark scheme", "https://www.azimtutors.org/__l5e/assets-v1/b4e4e2c1-cf18-40d1-930d-55c0705afc1a/STEP-STEP-2023-STEP-2-Mark-scheme.pdf"]]});

PAPERS.push({"id": "2023-3", "year": 2023, "paper": 3, "count": 12, "url": "https://www.azimtutors.org/__l5e/assets-v1/4beda955-7911-46b7-b3c8-23b68261e84a/STEP-STEP-2023-STEP-3-Question-paper.pdf", "resources": [["Report & mark scheme", "https://www.azimtutors.org/__l5e/assets-v1/2e4fb3e3-7dac-4c64-83db-74eb8c655a42/STEP-STEP-2023-STEP-3-Mark-scheme.pdf"]]});

PAPERS.push({"id": "2024-2", "year": 2024, "paper": 2, "count": 12, "url": "https://www.azimtutors.org/__l5e/assets-v1/85cde7d1-3f06-45b8-939a-40baec96986c/STEP-STEP-2024-STEP-2-Question-paper.pdf", "resources": [["Report & mark scheme", "https://www.azimtutors.org/__l5e/assets-v1/86d70f85-265a-420a-ad47-055928fbb130/STEP-STEP-2024-STEP-2-Mark-scheme.pdf"]]});

PAPERS.push({"id": "2024-3", "year": 2024, "paper": 3, "count": 12, "url": "https://www.azimtutors.org/__l5e/assets-v1/3ee0b074-ff31-4a9f-8195-9e62eb18141a/STEP-STEP-2024-STEP-3-Question-paper.pdf", "resources": [["Report & mark scheme", "https://www.azimtutors.org/__l5e/assets-v1/69c3014f-817b-4315-9e1c-138ceeb4e788/STEP-STEP-2024-STEP-3-Mark-scheme.pdf"]]});

PAPERS.push({"id": "2025-2", "year": 2025, "paper": 2, "count": 12, "url": "https://www.azimtutors.org/__l5e/assets-v1/cedd33ad-c8dd-4e72-b891-5a8c9207449c/STEP-STEP-2025-STEP-2-Question-paper.pdf", "resources": [["Examiner report", "https://www.azimtutors.org/__l5e/assets-v1/e919ac03-8fba-464b-bfef-f22d3c30d85b/STEP-STEP-2025-STEP-2-Examiner-report.pdf"], ["Official mark scheme", "https://www.azimtutors.org/__l5e/assets-v1/2a721270-088e-4d1a-8726-87e5c912808e/STEP-STEP-2025-STEP-2-Mark-scheme.pdf"]]});

PAPERS.push({"id": "2025-3", "year": 2025, "paper": 3, "count": 12, "url": "https://www.azimtutors.org/__l5e/assets-v1/8a3d979f-926d-49ed-ba38-f672681e80ed/STEP-STEP-2025-STEP-3-Question-paper.pdf", "resources": [["Examiner report", "https://www.azimtutors.org/__l5e/assets-v1/237e5aad-0b7d-47b2-a8ec-9c2502f816f0/STEP-STEP-2025-STEP-3-Examiner-report.pdf"], ["Official mark scheme", "https://www.azimtutors.org/__l5e/assets-v1/b0c8fcd5-3517-40c7-822b-2b93f2b847c9/STEP-STEP-2025-STEP-3-Mark-scheme.pdf"]]});

PAPERS.push({"id": "2026-2", "year": 2026, "paper": 2, "count": 12, "url": "https://www.azimtutors.org/__l5e/assets-v1/a2359f7d-8852-4c57-bc40-3c98e4c6f0df/STEP-STEP-2026-STEP-2-Question-paper.pdf", "resources": []});

PAPERS.push({"id": "2026-3", "year": 2026, "paper": 3, "count": 12, "url": "https://www.azimtutors.org/__l5e/assets-v1/c3ddf98f-df1a-40ab-96ee-495f52b9663a/STEP-STEP-2026-STEP-3-Question-paper.pdf", "resources": []});
