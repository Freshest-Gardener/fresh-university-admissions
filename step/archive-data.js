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
 if(year<2022) resources.push(['Worked solutions',REPORT_ROOT+base+'%20Solutions.pdf']);
 if(year<=2019) resources.push(['Official mark scheme',REPORT_ROOT+base+'%20Mark%20Scheme.pdf']);
 if(year===2022) resources.push(['Report & mark scheme',REPORT_ROOT+base+'%20Examiners%27%20Report%20and%20Mark%20Scheme.pdf']);
 else if(id!=='2019-1') resources.push(['Examiner report',REPORT_ROOT+base+'%20Examiners%27%20Report.pdf']);
 // 2019 STEP 1 report listing was present; source retrieval did not resolve, so keep the verified index.
 else resources.push(['Source archive & reports','https://www.physicsandmathstutor.com/admissions/step/']);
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
