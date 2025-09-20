# Save this as asi_analyzer_app.py and run using `streamlit run asi_analyzer_app.py`

import streamlit as st
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
import warnings
warnings.filterwarnings('ignore')

# Streamlit page config
st.set_page_config(page_title="ASI Analyzer", layout="wide")

# Matplotlib/Seaborn style
plt.style.use('default')
plt.rcParams['figure.figsize'] = (12, 8)
plt.rcParams['font.size'] = 10
sns.set_palette("husl")


@st.cache_data
def load_asi_data():
    # Historical data
    historical_data = {
        'Year': ['2021-22', '2022-23', '2023-24'],
        'NUMBER OF FACTORIES': [249987, 253334, 260061],
        'FIXED CAPITAL': [37263544400, 41217945800, 46240903500],
        'NET VALUE ADDED': [17483246600, 18804111300, 21031433500],
        'NUMBER OF WORKERS': [13609931, 14616971, 15519957],
        'TOTAL PERSON ENGAGED': [17215350, 18494962, 19589131],
        'VALUE OF OUTPUT': [119271514700, 144866022800, 153271660900],
        'WAGES TO WORKERS': [2645593000, 2999038000, 3359865300],
        'TOTAL EMOLUMENTS': [5608280100, 6404907000, 7164690300],
    }

    # State data
    state_data_2023 = {
        'States': [
            'Maharashtra', 'Gujarat', 'Tamil Nadu', 'Karnataka', 'Uttar Pradesh', 
            'Haryana', 'Rajasthan', 'Andhra Pradesh', 'Telangana', 'West Bengal',
            'Madhya Pradesh', 'Odisha', 'Uttarakhand', 'Punjab', 'Jharkhand',
            'Chattisgarh', 'Himachal Pradesh', 'Kerala', 'Dadra & N Haveli & Daman & Diu',
            'Assam', 'Goa', 'Bihar', 'Sikkim', 'Jammu & Kashmir', 'Puducherry'
        ],
        'Factories': [
            26539, 33311, 40121, 14984, 22141, 10389, 10868, 16011, 13446, 10107,
            5102, 3281, 2897, 13166, 2889, 5210, 2650, 7528, 2670, 6049,
            688, 3386, 87, 999, 761
        ],
        'Workers': [
            1849633, 1978830, 2475675, 968922, 1280760, 946914, 596600, 635844,
            772749, 608746, 384680, 314090, 351659, 627499, 190991, 239408,
            172793, 282993, 222878, 201498, 66181, 117074, 20825, 51826, 42240
        ],
        'Net Value Added': [
            3414598, 2909930, 2139565, 1615927, 1457778, 1355702, 876745, 800708,
            711842, 668039, 658779, 584649, 564346, 521099, 477467, 354426,
            354248, 347467, 289959, 242918, 147757, 139412, 152894, 76567, 71630
        ],
        'Total Output': [
            22185021, 26394994, 15493955, 9855829, 11023585, 11083306, 6079814, 6836233,
            4098642, 6055201, 4516749, 5227811, 2808803, 4075427, 2616396, 3343617,
            1637094, 2641890, 2261625, 1279092, 695417, 1315973, 315742, 398897, 389655
        ]
    }

    # Industry data
    industry_data_2023 = {
        'Description': [
            'BASIC METALS','MOTOR VEHICLES','CHEMICALS','PHARMACEUTICALS','MACHINERY',
            'FOOD PRODUCTS','COKE & PETROLEUM','ELECTRICAL EQUIPMENT','OTHER INDUSTRIES'
        ],
        'Factories': [12817, 6618, 14387, 5756, 14393, 41596, 1857, 8100, 15507],
        'Workers': [1242968, 1109398, 851378, 624563, 913840, 1681312, 133677, 672359, 413710],
        'Net Value Added': [2341551, 1897027, 1845021, 1607715, 1546827, 1535776, 1277993, 1057609, 955943]
    }

    historical_df = pd.DataFrame(historical_data)
    state_df = pd.DataFrame(state_data_2023)
    industry_df = pd.DataFrame(industry_data_2023)

    # Calculate metrics
    state_df['NVA_per_Factory'] = state_df['Net Value Added'] / state_df['Factories']
    state_df['NVA_per_Worker'] = state_df['Net Value Added'] / state_df['Workers']

    industry_df['NVA_per_Factory'] = industry_df['Net Value Added'] / industry_df['Factories']
    industry_df['NVA_per_Worker'] = industry_df['Net Value Added'] / industry_df['Workers']

    historical_df['NVA_per_Factory'] = historical_df['NET VALUE ADDED'] / historical_df['NUMBER OF FACTORIES']
    historical_df['NVA_per_Worker'] = historical_df['NET VALUE ADDED'] / historical_df['NUMBER OF WORKERS']

    return historical_df, state_df, industry_df


historical_df, state_df, industry_df = load_asi_data()

st.title("📊 ASI Analyzer")
st.markdown("### Analysis of Indian Manufacturing Productivity by State and Industry")

# Sidebar
st.sidebar.header("Options")
selected_question = st.sidebar.selectbox(
    "Select Analysis",
    [
        "Q1: Tamil Nadu Productivity",
        "Q2: Productivity Trends",
        "Q3: Industry Productivity"
    ]
)

# Q1: Tamil Nadu Productivity
if selected_question == "Q1: Tamil Nadu Productivity":
    st.subheader("Tamil Nadu Productivity Analysis")
    top_states = state_df.nlargest(6, 'Factories')
    fig, ax = plt.subplots()
    bars = ax.bar(top_states['States'], top_states['Factories'], color='skyblue')
    tn_idx = list(top_states['States']).index('Tamil Nadu')
    bars[tn_idx].set_color('orange')
    ax.set_ylabel("Number of Factories")
    ax.set_title("Top 6 States by Factories (TN Highlighted)")
    st.pyplot(fig)

    # NVA per Factory
    fig, ax = plt.subplots()
    bars = ax.bar(top_states['States'], top_states['NVA_per_Factory']/100000, color='lightcoral')
    bars[tn_idx].set_color('red')
    ax.set_ylabel("NVA per Factory (Rs. Crores)")
    ax.set_title("Net Value Added per Factory")
    st.pyplot(fig)

    st.markdown(f"**Tamil Nadu NVA per Factory:** ₹{top_states.iloc[tn_idx]['NVA_per_Factory']/100000:.2f} Crores")

# Q2: Productivity Trends
elif selected_question == "Q2: Productivity Trends":
    st.subheader("Historical Productivity Trends")
    fig, ax = plt.subplots()
    ax.plot(historical_df['Year'], historical_df['NVA_per_Factory']/100000, marker='o', color='green', linewidth=2)
    ax.set_ylabel("NVA per Factory (Rs. Crores)")
    ax.set_title("NVA per Factory Trend (2021-24)")
    st.pyplot(fig)

# Q3: Industry Productivity
elif selected_question == "Q3: Industry Productivity":
    st.subheader("Most Productive Industries")
    top_industries = industry_df.nlargest(5, 'NVA_per_Worker')
    fig, ax = plt.subplots()
    ax.barh(top_industries['Description'], top_industries['NVA_per_Worker']/100000, color='lightgreen')
    ax.set_xlabel("NVA per Worker (Rs. Lakhs)")
    ax.set_title("Top 5 Industries by Productivity")
    st.pyplot(fig)

st.markdown("### ✅ ASI Analyzer - Interactive Charts Completed")
