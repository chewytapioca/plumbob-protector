from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'kawaii_charts'
OUT.mkdir(exist_ok=True)
BG = '#fcf8f0'
INK = '#526747'
PALETTE = ['#b5c9a4','#e7abb9','#e9d29c','#b9cce4','#cbbce2','#e6bda5','#b8d5cb']
plt.rcParams.update({'font.family':'DejaVu Sans','text.color':INK,'axes.labelcolor':INK,'xtick.color':INK,'ytick.color':INK,'savefig.facecolor':BG})
issues = pd.read_csv(ROOT / 'INFO410 Coding - Data Collection (1).csv', header=1).dropna(subset=['Issue Type'])
safety = pd.read_csv(ROOT / 'INFO410 Coding - Safety Practices.csv', header=1).dropna(subset=['Additional Notes'])
survey = pd.read_csv(ROOT / 'INFO410 Coding - Reddit Survey.csv').dropna(subset=['Content'])
issue_counts = issues['Issue Type'].str.split(',').explode().str.strip().value_counts()
issue_counts.loc['Reupload/stolen content'] = 0
practice_counts = safety['Additional Notes'].str.split(';').explode().str.strip().value_counts()

def chart(counts, title, subtitle, filename, denominator=None):
    fig, ax = plt.subplots(figsize=(11, 2.3 + .56*len(counts)), facecolor=BG)
    ax.set_facecolor(BG)
    for i, (label, count) in enumerate(counts.items()):
        if count:
            ax.add_patch(FancyBboxPatch((0,i-.25),count,.5,boxstyle='round,pad=0,rounding_size=0.25',facecolor=PALETTE[i%len(PALETTE)],edgecolor='none'))
        value = str(count) if denominator is None else f'{count}  ({count/denominator:.0%})'
        ax.text(count+.5,i,value,va='center',fontsize=11,color=INK)
    ax.set_yticks(range(len(counts)),counts.index,fontsize=10)
    ax.set_ylim(len(counts)-.5,-.5)
    ax.set_xlim(0,max(counts)*1.25)
    ax.set_xticks([])
    ax.tick_params(length=0)
    for spine in ax.spines.values(): spine.set_visible(False)
    fig.text(.05,.95,title,fontsize=20,weight='bold',va='top')
    fig.text(.05,.89,subtitle,fontsize=10,va='top')
    fig.subplots_adjust(left=.43,right=.95,top=.80,bottom=.08)
    fig.savefig(OUT / filename,dpi=220,bbox_inches='tight',pad_inches=.3)
    plt.close(fig)

chart(issue_counts,'What are Simmers talking about?','154 coded entries | Multiple tags allowed','01_issue_types.png',len(issues))
short = {'Check file types (.package = CC, scripts = red flag)':'Check file types','Follow community alerts (Discord, Sims After Dark, EA list)':'Follow community alerts','Remediation (delete, scan, change passwords, reinstall)':'Remediation'}
chart(practice_counts.head(10).rename(index=short),'Little habits for safer modding','109 coded entries | Top 10 practices and perspectives','02_safety_practices.png')
chart(survey['Subreddit'].value_counts(),'Our little Sims community','30 survey entries | Subreddit distribution','03_survey_communities.png')
