// src/data/data.js

// 写在最前
// xun 是迅雷 kuake 是夸克 baidu 是百度  tutorial 是安装教程 需要什么添加什么
const db =
  [
    // windows adobe
    {
      "tab": "Adobe",
      "icon": "",
      "list": [
        {
          "title": "Photoshop",//标题
          "icon": "icons/photoshop.svg",//图标
          "nav": [
            {//------------------------软件版本模块-始
              "name": "PS 2025",
              "xun": "https://pan.xunlei.com/s/VOaUxmBCBEI3y3FWf4OWx5AlA1?pwd=qy5t#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/8125f60041ee",      //夸克模块
            },//-----------------------软件版本模块-终
            {
              "name": "PS 2024",
              "xun": "https://pan.xunlei.com/s/VOaUxqTY-WybmoYVI_MP45bxA1?pwd=wz2e#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/0c666e0c8243",      //夸克模块
            },
            {
              "name": "PS 2023",
              "xun": "https://pan.xunlei.com/s/VOaUxt42vklTs6XhAU8o-2uWA1?pwd=n3xs#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/b2d83801e237",      //夸克模块
             // "baidu": " https://pan.baidu.com/s/14TMjUp-Tt3VhfuaKvvjzyA?pwd=1111",      //百度模块
            },
            {
              "name": "PS 2022",
              "xun": "https://pan.xunlei.com/s/VOaUxvicSWxQy8Lk8da9iwHqA1?pwd=274r#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/14081c593a12",      //夸克模块
             // "baidu": " https://pan.baidu.com/s/1NGZMzhmspwBhSQFdWhWxaQ?pwd=1111",      //百度模块              
            },
            {
              "name": "PS 2021",
              "xun": "https://pan.xunlei.com/s/VOaUxyLCaIlHTn3gCzoSocFQA1?pwd=eda2#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/73160805b082",      //夸克模块
             // "baidu": "https://pan.baidu.com/s/1mY4t9Ozuq2SF-63ciS_EqQ?pwd=1111",      //百度模块              
            },
            {
              "name": "PS 2020",
              "xun": "https://pan.xunlei.com/s/VOaUy0PUP9-EvzQMvTXu6FzZA1?pwd=qnvz#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/7824798cd773",      //夸克模块
             // "baidu": " https://pan.baidu.com/s/1ZnHxMUMNEOLeQxUf_me6cw?pwd=1111",      //百度模块              
            },
            {
              "name": "PS 2019",
              "xun": "https://pan.xunlei.com/s/VOaUy35z-_sX8tNvfCicmeH0A1?pwd=w2cf#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/f649e64230e3",      //夸克模块
            // // "baidu": "https://pan.baidu.com/s/1ljDcDI6wwvf7KLeWX7lB5A?pwd=1111",      //百度模块              
            },
            {
              "name": "PS 2018",
              "xun": "https://pan.xunlei.com/s/VOaUy5Ga-h-IZ5IJ_S5D06WhA1?pwd=mcg6#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/8e464afaf2f2",      //夸克模块
             // "baidu": "https://pan.baidu.com/s/1kzGpA4g9kT7z00W716-lww?pwd=1111",      //百度模块              
            },
            {
              "name": "PS 2017",
              "xun": "https://pan.xunlei.com/s/VOaUyE44A6wW0tTShVr1TQbuA1?pwd=28ij#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/749f97abd482",      //夸克模块
             // "baidu": "https://pan.baidu.com/s/1tNVVBHRQ2Sj8bvVdEmJ4HQ?pwd=1111",      //百度模块              
            }]
        },
        {
          "title": "illustrator",
          "icon": "icons/illustrator.svg",
          "nav":
            [{
              "name": "AI 2025",
              "xun": "https://pan.xunlei.com/s/VOaUyokIlNGYYUUMnMHTwSnGA1?pwd=akbx#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/d59e303e179b",      //夸克模块
              //              "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
            },
            {
              "name": "AI 2024",
              "xun": "https://pan.xunlei.com/s/VOaUyqzUaIlHTn3gCzoSpKA0A1?pwd=v5ae#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/fe629c2d3275",      //夸克模块
              //               "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
            },
            {
              "name": "AI 2023",
              "xun": "https://pan.xunlei.com/s/VOaUyt04uthazjpJaKGYxwTxA1?pwd=jshs#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/04b896741c2e",      //夸克模块
              //               "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
            },
            {
              "name": "AI 2022",
              "xun": "https://pan.xunlei.com/s/VOaUyvRK8mFV8iQP_UrCpoQKA1?pwd=f86u#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/35c200b87988",      //夸克模块
              //               "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
            },
            {
              "name": "AI 2021",
              "xun": "https://pan.xunlei.com/s/VOaUyxZ3_RgRMyak-IoaHlCzA1?pwd=qqx6#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/906b68c99fa1",      //夸克模块
              //               "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块            
            },
            {
              "name": "AI 2020",
              "xun": "https://pan.xunlei.com/s/VOaUz-5iCZlotE-eC7vUCGSjA1?pwd=6jhk#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/3405071ab215",      //夸克模块
              //               "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块            
            },
            {
              "name": "AI 2019",
              "xun": "https://pan.xunlei.com/s/VOaUz10ExN42AQ9BQtieyPDbA1?pwd=h2b4#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/973eba89ad7c",      //夸克模块
              //               "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
            },
            {
              "name": "AI 2018",
              "xun": "https://pan.xunlei.com/s/VOaUz3Kr2_qj_22rkU74HiYaA1?pwd=93bp#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/e6cf6cb89ced",      //夸克模块
              //               "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
            },
            {
              "name": "AI 2017",
              "xun": "https://pan.xunlei.com/s/VOaUz5FQFvdahBySrZeJE71uA1?pwd=8ut3#",          //迅雷模块
              "kuake": "https://pan.quark.cn/s/74fd0fd519b8",      //夸克模块
              //               "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块            
            }]
        },
        {
          "title": "After Effects",
          "icon": "icons/after-effects.svg",
          "nav": [{
            "name": "AE 2025",
            "xun": "https://pan.xunlei.com/s/VOaUzNOiwoBNdQAoVv0mKVroA1?pwd=6pw6#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/cc5b78ceb42f",      //夸克模块
          //  "baidu": " https://pan.baidu.com/s/1mKwGKBkSr2buxaSoYCWrtQ?pwd=1111",       //百度模块
          },
          {
            "name": "AE 2024",
            "xun": "https://pan.xunlei.com/s/VOaUzPXRKq4RtdompKXfkBcdA1?pwd=7nwd#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/5f696044447f",      //夸克模块
            //  "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
          },
          {
            "name": "AE 2023",
            "xun": "https://pan.xunlei.com/s/VOaUzSIRQ3VaGxxCqUSsCSW3A1?pwd=jnsk#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/9aa4005f94d5",      //夸克模块
            //  "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
          },
          {
            "name": "AE 2022",
            "xun": "https://pan.xunlei.com/s/VOaUzUbGYZMoOYmcO93OK5m8A1?pwd=gzn4#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/2ad5ca7f60d6=",      //夸克模块
            //  "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
          },
          {
            "name": "AE 2021",
            "xun": "https://pan.xunlei.com/s/VOaUzWon-WybmoYVI_MP5Kd1A1?pwd=h665#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/f5d8a70fafc2",      //夸克模块
            //  "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
          },
          {
            "name": "AE 2020",
            "xun": "https://pan.xunlei.com/s/VOaUz_Sq2jHk-rJYE5hN7Eh6A1?pwd=69zy#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/1fe65413934c",      //夸克模块
            // "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
          },
          {
            "name": "AE 2019",
            "xun": "https://pan.xunlei.com/s/VOaUzcSJ-_sX8tNvfCicniyXA1?pwd=prcn#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/0671d3c96d54",      //夸克模块
            //  "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
          },
          {
            "name": "AE 2018",
            "xun": "https://pan.xunlei.com/s/VOaUzegnhO5gpMnrIKts8oI8A1?pwd=hqrd#", //迅雷模块
            //            "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
          },
          {
            "name": "AE 2017",
            "xun": "https://pan.xunlei.com/s/VOaUzgpRDC8w5tT6z-dk4qRzA1?pwd=u3eb#", //迅雷模块
            //            "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块
          }]
        },
        {
          "title": "LightRoom",
          "icon": "icons/lightroom-classic.svg",
          "nav": [{
            "name": "LR 14.0.1",
            "xun": "https://pan.xunlei.com/s/VOaUzoGqvklTs6XhAU8o0LoIA1?pwd=7dss#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/6c78d269e38a",      //夸克模块
          //  "baidu": " https://pan.baidu.com/s/1nPZdU4HNzJheOOBzSWWpbg?pwd=1111",       //百度模块
          },
          {
            "name": "LR 13.0",
            "xun": "https://pan.xunlei.com/s/VOaUzqM9xPoIxS1aP4pE61Z6A1?pwd=96in#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/2fc9832018e6",      //夸克模块
          //  "baidu": "https://pan.baidu.com/s/1kkb7LEZ82EWBy10kBJKRQA?pwd=1111",       //百度模块
          },
          {
            "name": "LR 12.0",
            "xun": "https://pan.xunlei.com/s/VOaUzsBIhO5gpMnrIKts8xeWA1?pwd=u9mb#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/b5ce6d735a88",      //夸克模块
          //  "baidu": "https://pan.baidu.com/s/11X0qNiRxsmn5B-OkNhAPhw?pwd=1111",       //百度模块
          },
          {
            "name": "LR 11.0.1",
            "xun": "https://pan.xunlei.com/s/VOaV-571IZ3N0b128CaHghkKA1?pwd=a32j#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/301916e95917",      //夸克模块
          //  "baidu": "https://pan.baidu.com/s/1fvaNwsnTpz8Qvg1ovoNHGA?pwd=1111",       //百度模块
          },
          {
            "name": "LR 10.1",
            "xun": "https://pan.xunlei.com/s/VOaV-7P9P9-EvzQMvTXu7qzaA1?pwd=yftn#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/099c3eb3681c",      //夸克模块
          //  "baidu": "https://pan.baidu.com/s/1QvBt2U5QA8WTNlVRZDqGnQ?pwd=1111",       //百度模块
          }]
        },
        {
          "title": "Acrobat",
          "icon": "icons/Acrobat.svg",
          "nav": [{
            "name": "Acrobat 2025",
            "xun": "https://pan.xunlei.com/s/VOaV-JsMSWxQy8Lk8da9km-yA1?pwd=2jkc#", //迅雷模块
            "kuake": "https://pan.quark.cn/s/a42937d54b4a",      //夸克模块
          ////  "baidu": " https://pan.baidu.com/s/1YQF1_yJfNH2HqRjSeA9yog?pwd=1111 ",       //百度模块
          },
          {
            "name": "Acrobat 2024",
            "xun": "https://pan.xunlei.com/s/VOaV-MB7f9BbRjNuWQMg3IsHA1?pwd=3ig9#", //迅雷模块
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://cdn.jsdelivr.net/npm/element-plus",       //百度模块 
          },
          {
            "name": "Acrobat 2023",
            "xun": "https://pan.xunlei.com/s/VOaV-Nt6A6wW0tTShVr1VFcCA1?pwd=uudb#", //迅雷模块
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Acrobat 2022",
            "xun": "https://pan.xunlei.com/s/VOaV-QJoKq4RtdompKXfkydFA1?pwd=cpqu#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Acrobat 2021",
            "xun": "https://pan.xunlei.com/s/VOaV-SU1Q3VaGxxCqUSsD8bvA1?pwd=8gr8#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Acrobat 2020",
            "xun": "https://pan.xunlei.com/s/VOaV-UUS1HXP7pn_BAwQ9VKtA1?pwd=nt97#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Acrobat XI",
            "xun": "https://pan.xunlei.com/s/VOaV-Xfd-_sX8tNvfCicoIOzA1?pwd=4eg7#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Acrobat 9",
            "xun": "https://pan.xunlei.com/s/VOaV-ZkWvklTs6XhAU8o0wwsA1?pwd=pqu5#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },]
        },
        {
          "title": "InDesign",
          "icon": "icons/indesign.svg",
          "nav": [{
            "name": "ID 2025",
            "xun": "https://pan.xunlei.com/s/VOaV-fOYf9BbRjNuWQMg3fb5A1?pwd=fsiw#",
            "kuake": "https://pan.quark.cn/s/08a092bec8d9",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "ID 2024",
            "xun": "https://pan.xunlei.com/s/VOaV-hkD_RgRMyak-IoaJ0hzA1?pwd=jctm#",
            /*  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",*/      //百度模块 
          },
          {
            "name": "ID 2023",
            "xun": "https://pan.xunlei.com/s/VOaV-jwowoBNdQAoVv0mLWJ8A1?pwd=hmkv#",
            /*  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",*/       //百度模块 
          },
          {
            "name": "ID 2022",
            "xun": "https://pan.xunlei.com/s/VOaV-lp1YZMoOYmcO93OLEmbA1?pwd=zsw3#",
            /*  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#", */      //百度模块 
          },
          {
            "name": "ID 2021",
            "xun": "https://pan.xunlei.com/s/VOaV-nX8BEI3y3FWf4OWzZc5A1?pwd=wqtm#",
            /*  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",*/       //百度模块 
          },
          {
            "name": "ID 2020",
            "xun": "https://pan.xunlei.com/s/VOaV-rsx_RgRMyak-IoaJ7m1A1?pwd=943i#",
            /*  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",*/       //百度模块 
          },
          {
            "name": "ID 2019",
            "xun": "https://pan.xunlei.com/s/VOaV-uO67TIQptzCoTry4DlHA1?pwd=3e6f#",
            /*  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",*/       //百度模块 
          },
          {
            "name": "ID 2018",
            "xun": "https://pan.xunlei.com/s/VOaV-wRCCZlotE-eC7vUDhMUA1?pwd=pjrp#",
            /*  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",*/       //百度模块 
          }]
        },
        {
          "title": "InCopy",
          "icon": "icons/incopy.svg",
          "nav": [{
            "name": "IC 2025",
            "xun": "https://pan.xunlei.com/s/VOaV0-OHQ6eFUQeSh7OMLytGA1?pwd=2nkb#",
            //  "kuake": "https://pan.quark.cn/s/6704ed45def3",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "IC 2024",
            "xun": "https://pan.xunlei.com/s/VOaV01d6Kq4RtdompKXflP5MA1?pwd=scsh#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "IC 2023",
            "xun": "https://pan.xunlei.com/s/VOaV051SvklTs6XhAU8o1H64A1?pwd=8ypm#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "IC 2022",
            "xun": "https://pan.xunlei.com/s/VOaV076q-_sX8tNvfCicofM4A1?pwd=7pbz#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },]
        },
        {
          "title": "Bridge",
          "icon": "icons/bridge.svg",
          "nav": [{
            "name": "BR 2025",
            "xun": "https://pan.xunlei.com/s/VOaV0HDQlNGYYUUMnMHTy5AhA1?pwd=b6by#",
            "kuake": "https://pan.quark.cn/s/b8a7c6f11a69",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "BR 2024",
            "xun": "https://pan.xunlei.com/s/VOaV0J51xzQSFI5JyTN3tqcPA1?pwd=8fee#",
            "kuake": "https://pan.quark.cn/s/c830a0a4d690",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "BR 2023",
            "xun": "https://pan.xunlei.com/s/VOaV0Kz7-WybmoYVI_MP6kl_A1?pwd=edz9#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "BR 2022",
            "xun": "https://pan.xunlei.com/s/VOaV0Mf5BEI3y3FWf4OWzw8SA1?pwd=x9eh#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "BR 2021",
            "xun": "https://pan.xunlei.com/s/VOaV0O_5JbNjML6dcS7ulFD4A1?pwd=htgc#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "BR 2020",
            "xun": "https://pan.xunlei.com/s/VOaV0QaGxN42AQ9BQtif-V4AA1?pwd=ucnh#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "BR 2019",
            "xun": "https://pan.xunlei.com/s/VOaV0SVVBCynPo4VLrHZ4pREA1?pwd=tdza#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Premiere",
          "icon": "icons/premiere.svg",
          "nav": [{
            "name": "PR 2025",
            "xun": "https://pan.xunlei.com/s/VOaV0ZwWxPoIxS1aP4pE7PKbA1?pwd=2jmz#",
            "kuake": "https://pan.quark.cn/s/530528ea81c9",      //夸克模块
          //  "baidu": " https://pan.baidu.com/s/1sQXGRkRFZHlldq9D0YHacg?pwd=1111 ",       //百度模块 
          },
          {
            "name": "PR 2024",
            "xun": "https://pan.xunlei.com/s/VOaV0axArjmjg3Mugd6hcFs1A1?pwd=vwz3#",
            "kuake": "https://pan.quark.cn/s/59ff2c4c10ee",      //夸克模块
          //  "baidu": " https://pan.baidu.com/s/1JzDGLN2aUwUBBAomwwP6ug?pwd=1111",       //百度模块 
          },
          {
            "name": "PR 2023",
            "xun": "https://pan.xunlei.com/s/VOaV0cpA1HXP7pn_BAwQAExGA1?pwd=wbdb#",
            "kuake": "https://pan.quark.cn/s/32668e5cf19f",      //夸克模块
          //  "baidu": " https://pan.baidu.com/s/1YpuZO68EeJ8CbnEJxbYfqQ?pwd=1111",       //百度模块 
          },
          {
            "name": "PR 2022",
            "xun": "https://pan.xunlei.com/s/VOaV0eZRPm2zfxOiCSjj3MRtA1?pwd=rtra#",
            "kuake": "https://pan.quark.cn/s/f1459c5ae8bb",      //夸克模块
          // // "baidu": " https://pan.baidu.com/s/161rrNYGi1SqkRQ2bOqYs7A?pwd=1111",       //百度模块 
          },
          {
            "name": "PR 2021",
            "xun": "https://pan.xunlei.com/s/VOaV0gDBvklTs6XhAU8o1bvQA1?pwd=w3kn#",
            "kuake": "https://pan.quark.cn/s/6a17e899d6d9",      //夸克模块
          //  "baidu": "https://pan.baidu.com/s/13e-Ca3ainilRV9XyOYXPzg?pwd=1111 ",       //百度模块 
          },
          {
            "name": "PR 2020",
            "xun": "https://pan.xunlei.com/s/VOaV0iKvFvdahBySrZeJGC4PA1?pwd=sxb9#",
            "kuake": "https://pan.quark.cn/s/8352cfcae49e",      //夸克模块
          //  "baidu": "https://pan.baidu.com/s/19bpoV7REiJSGoBh8pR7mOg?pwd=1111",       //百度模块 
          },
          {
            "name": "PR 2019",
            "xun": "https://pan.xunlei.com/s/VOaV0l-b-_sX8tNvfCicp3OlA1?pwd=dxwd#",
            "kuake": "https://pan.quark.cn/s/c0f0f5f8a1c3",      //夸克模块
           // "baidu": "https://pan.baidu.com/s/1DKD2S_phl8Ba55TOdgwf3w?pwd=1111",       //百度模块 
          }]
        },
        {
          "title": "Audition",
          "icon": "icons/audition.svg",
          "nav": [{
            "name": "AU 2025",
            "xun": "https://pan.xunlei.com/s/VOaV11gBFvdahBySrZeJGPywA1?pwd=79nj#",
            "kuake": "https://pan.quark.cn/s/a0166a929cab",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "AU 2024",
            "xun": "https://pan.xunlei.com/s/VOaV14dLSUIg5GpmOw7EZcocA1?pwd=2act#",
            "kuake": "https://pan.quark.cn/s/bdd62ae7168b",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "AU 2023",
            "xun": "https://pan.xunlei.com/s/VOaV16_nYZMoOYmcO93OMBYYA1?pwd=z3bq#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "AU 2022",
            "xun": "https://pan.xunlei.com/s/VOaV18OivklTs6XhAU8o2-4JA1?pwd=g4ip#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Animate",
          "icon": "icons/animate.svg",
          "nav": [{
            "name": "An 2025",
            //  "xun": "https://pan.xunlei.com/s/VOaV1Hp6IZ3N0b128CaHi1iEA1?pwd=2jgv#",
            "kuake": "https://pan.quark.cn/s/8d807213233a",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块
          },
          {
            "name": "An 2024",
            "xun": "https://pan.xunlei.com/s/VOaV1Hp6IZ3N0b128CaHi1iEA1?pwd=2jgv#",
            "kuake": "https://pan.quark.cn/s/fe458999cab4",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "An 2023",
            "xun": "https://pan.xunlei.com/s/VOaV1KKt_RgRMyak-IoaKMp_A1?pwd=dy5q#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "An 2022",
            "xun": "https://pan.xunlei.com/s/VOaV1MK0-h-IZ5IJ_S5D3AGFA1?pwd=hwiy#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "An 2021",
            "xun": "https://pan.xunlei.com/s/VOaV1OQiifmWiDsmMwcjClv-A1?pwd=ycdf#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "An 2020",
            "xun": "https://pan.xunlei.com/s/VOaV1Q3OaIlHTn3gCzoSrsV8A1?pwd=5ysw#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "An 2019",
            "xun": "https://pan.xunlei.com/s/VOaV1SSHCZlotE-eC7vUEki7A1?pwd=pzbf#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "An 2018",
            "xun": "https://pan.xunlei.com/s/VOaV1U_IQ6eFUQeSh7OMN9UpA1?pwd=xfjj#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "An 2017",
            "xun": "https://pan.xunlei.com/s/VOaV1WjQIZ3N0b128CaHiBSeA1?pwd=kcsk#",
            //   "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Dreamweaver",
          "icon": "icons/dreamweaver.svg",
          "nav": [{
            "name": "DW 2021",
            //  "xun": "https://pan.xunlei.com/s/VOaV1ckdifmWiDsmMwcjCzCLA1?pwd=w83p#",
            "kuake": "https://pan.quark.cn/s/92fa42923c3a",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "DW 2021",
            "xun": "https://pan.xunlei.com/s/VOaV1ckdifmWiDsmMwcjCzCLA1?pwd=w83p#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "DW 2020",
            "xun": "https://pan.xunlei.com/s/VOaV1eJbQD5152QkNmOHI1sjA1?pwd=3fwj#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "DW 2019",
            "xun": "https://pan.xunlei.com/s/VOaV1gGKBCynPo4VLrHZ5bs0A1?pwd=8y3n#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "DW 2018",
            "xun": "https://pan.xunlei.com/s/VOaV1hy5aIlHTn3gCzoSs1jkA1?pwd=rka3#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
      ]
    },
    // Adobe-Mac
    {
      "tab": "Adobe-MAC",
      "icon": "",
      "list": [
        {
          "title": "Mac-Photoshop",
          "icon": "icons/photoshop.svg",
          "nav": [
            {
              "name": "PS 2023",
              "xun": "https://pan.xunlei.com/s/VOaV2F1rxPoIxS1aP4pE8YFhA1?pwd=j3mv#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }
          ]
        },
        {
          "title": "Mac-AfterEffects",
          "icon": "icons/after-effects.svg",
          "nav": [{
            "name": "AE 2023",
            "xun": "https://pan.xunlei.com/s/VOaV2HjrDck7ghQRlI9NXlSUA1?pwd=bjst#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        }
      ]
    },
    // 电脑办公
    {
      "tab": "电脑办公",
      "icon": "",
      "list": [
        {
          "title": "office",
          "icon": "icons/office.svg",
          "nav": [{
            "name": "office2016",
            "xun": "https://pan.xunlei.com/s/VOaV69YWSUIg5GpmOw7EcGkZA1?pwd=dnbr#",
            "kuake": "https://pan.quark.cn/s/b2ea91b15023",      //夸克模块
          //  "baidu": "https://pan.baidu.com/s/1x-QE4q3AtQk3laDnheGKKg?pwd=1111",       //百度模块 
          },
          {
            "name": "office2019",
            "xun": "https://pan.xunlei.com/s/VOaV6789vklTs6XhAU8o5ZNlA1?pwd=ib7g#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "office2021",
            "xun": "https://pan.xunlei.com/s/VOaV64xLf9BbRjNuWQMg8bwZA1?pwd=aae3#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "office2024",
            "xun": "https://pan.xunlei.com/s/VOaV61O9Pm2zfxOiCSjj7uMIA1?pwd=97ef#",
            "kuake": "https://pan.quark.cn/s/01a3c743ff2c",      //夸克模块
          //  "baidu": "https://pan.baidu.com/s/1odtuBaVLTaI8LbfaJV8TRg?pwd=1111",       //百度模块 
          }]
        },
        {
          "title": "office-Mac",
          "icon": "icons/office.svg",
          "nav": [{
            "name": "office 2024 Mac 专业版",
            "xun": "https://pan.xunlei.com/s/VOaV6EAkFvdahBySrZeJKlcTA1?pwd=njxq#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "office 2021 Mac 专业版",
            "xun": "https://pan.xunlei.com/s/VOaV6Fo9woBNdQAoVv0mQZP6A1?pwd=7qpv#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }
          ]
        },
        {
          "title": "Visio",
          "icon": "icons/visio.png",
          "nav": [{
            "name": "Visio2016",
            "xun": "https://pan.xunlei.com/s/VOaV6JZg_RgRMyak-IoaNxaIA1?pwd=mqxb#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Visio2019",
            "xun": "https://pan.xunlei.com/s/VOaV6LdiN0YwdYGYBlCXhCoYA1?pwd=wnqr#",
            "kuake": "https://pan.quark.cn/s/d82c41640a2b",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Visio2021",
            "xun": "https://pan.xunlei.com/s/VOaV6NVk_RgRMyak-IoaO0-2A1?pwd=3k75#",
            "kuake": "https://pan.quark.cn/s/b1f142c67b22",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Visio2024",
            "xun": "https://pan.xunlei.com/s/VOaV6PJ3uthazjpJaKGZ3-L-A1?pwd=e85x#",
            "kuake": "https://pan.quark.cn/s/b98b96bb5d41",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Project",
          "icon": "icons/project.png",
          "nav": [{
            "name": "Project2016",
            "xun": "https://pan.xunlei.com/s/VOaV6SKL7FobphNhKkiS6UIkA1?pwd=dvme#",
            "kuake": "https://pan.quark.cn/s/a1f2ee724b7b",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Project2019",
            "xun": "https://pan.xunlei.com/s/VOaV6VbCQ3VaGxxCqUSsINkQA1?pwd=g8us#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Project2021",
            "xun": "https://pan.xunlei.com/s/VOaV6XMbrjmjg3Mugd6hgWMRA1?pwd=zfhr#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Project2024",
            "xun": "https://pan.xunlei.com/s/VOaV6Z5Vrjmjg3Mugd6hgXQ0A1?pwd=qvzc#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        }
      ]
    },
    // 常用精选
    {
      "tab": "常用精选",
      "icon": "",
      "list": [
        {
          "title": "软件卸载工具",
          "icon": "icons/uninstall.png",
          "nav": [
            {
              "name": "HiBit Uninstaller",
              "xun": "https://pan.xunlei.com/s/VOaV9TCX7Rsz3tdl5J187sUVA1?pwd=ignp#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Uninstall Tool",
              "xun": "https://pan.xunlei.com/s/VOaV9W-0IZ3N0b128CaHoH_ZA1?pwd=ddch#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Revo Uninstaller Pro",
              "xun": "https://pan.xunlei.com/s/VOaV9YGbYZMoOYmcO93OTJ72A1?pwd=3cnb#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "IObit Uninstall Pro",
              "xun": "https://pan.xunlei.com/s/VOaV9_GH1HXP7pn_BAwQGdfeA1?pwd=4te9#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
          ]
        },
        {
          "title": "激活工具",
          "icon": "icons/win.png",
          "nav": [
            {
              "name": "激活工具",
              "xun": "https://pan.xunlei.com/s/VOaV9c6pKq4RtdompKXfscEaA1?pwd=74j6#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "Everything",
          "icon": "icons/everything.png",
          "nav": [
            {
              "name": "Everything 1.4.1",
              "xun": "https://pan.xunlei.com/s/VOaV9eY1hRv_59vf81qc1ll5A1?pwd=7thc#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "解压缩工具",
          "icon": "icons/rar.png",
          "nav": [
            {
              "name": "RAR解压缩",
              "xun": "https://www.winrar.com.cn/",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "Bandicam录屏",
          "icon": "icons/bandicam.png",
          "nav": [
            {
              "name": "BD7.1.1",
              "xun": "https://pan.xunlei.com/s/VOaV9q-c7Rsz3tdl5J1886epA1?pwd=cjzv#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "Snipaste截图",
          "icon": "icons/snipaste.svg",
          "nav": [
            {
              "name": "Snipaste",
              "xun": "https://www.snipaste.com/",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "PDF-XChange",
          "icon": "icons/pdfxchange.png",
          "nav": [
            {
              "name": "PDF-XChange 10.1",
              "xun": "https://pan.xunlei.com/s/VOaV9v-lQ6eFUQeSh7OMTtJrA1?pwd=k9ie#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "PDF-XChange 9.5",
              "xun": "https://pan.xunlei.com/s/VOaV9wm2Kq4RtdompKXfsnrmA1?pwd=a6xj#",
              //   "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "LaTex",
          "icon": "icons/latex.jpg",
          "nav": [
            {
              "name": "LaTex 2024",
              "xun": "https://pan.xunlei.com/s/VOaVA-VpFvdahBySrZeJNimqA1?pwd=zkc5#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "LaTex 2022",
              "xun": "https://pan.xunlei.com/s/VOaVA1BKlNGYYUUMnMHU4zQ-A1?pwd=f4e6#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "LaTex 2021",
              "xun": "https://pan.xunlei.com/s/VOaVA33cJbNjML6dcS7usc3aA1?pwd=g2xb#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }
          ]
        },
        {
          "title": "虚拟机",
          "icon": "icons/vmware.png",
          "nav": [
            {
              "name": "Vmware14",
              "xun": "https://pan.xunlei.com/s/VOaVA6rE-WybmoYVI_MPD_J4A1?pwd=2wiq#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Vmware15",
              "xun": "https://pan.xunlei.com/s/VOaVA8iblNGYYUUMnMHU53IzA1?pwd=jppj#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Vmware16",
              "xun": "https://pan.xunlei.com/s/VOaVAAxmQ3VaGxxCqUSsLAVkA1?pwd=4p6h#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Vmware17",
              "xun": "https://pan.xunlei.com/s/VOaVACijm3LtvqIKfsnuG_UEA1?pwd=2xa5#",
              // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }
          ]
        },
      ]
    },
    // 三维动画
    {
      "tab": "三维动画",
      "icon": "",
      "list": [
        {
          "title": "3DMAX",
          "icon": "icons/3dmax.png",
          "nav": [
            {
              "name": "3DMAX 2026",
              "xun": "https://pan.xunlei.com/s/VOacxpuyQD5152QkNmOMX6vwA1?pwd=hyam#",
              "kuake": "https://pan.quark.cn/s/b01ef7f392c9",
              //   "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#"
            },
            {
              "name": "3DMAX 2025",
              "xun": "https://pan.xunlei.com/s/VOacxsNOuthazjpJaKGdM_R2A1?pwd=hmfk#",
              "kuake": "https://pan.quark.cn/s/c46e2de167a9",
              //   "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#"
            },
            {
              "name": "3DMAX 2024",
              "xun": "https://pan.xunlei.com/s/VOacxurJ2_qj_22rkU79mNcpA1?pwd=js8x#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#"
            },
            {
              "name": "3DMAX 2023",
              "xun": "https://pan.xunlei.com/s/VOacxxcaPCB3QpznDWewtzDcA1?pwd=smwr#",
              "kuake": "https://pan.quark.cn/s/dcde8c03a7da",
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#"
            },
            {
              "name": "3DMAX 2022",
              "xun": "https://pan.xunlei.com/s/VOacy0lZ8mFV8iQP_UrICLZcA1?pwd=kiqx#",
              "kuake": "https://pan.quark.cn/s/c1cf822aa6a3",
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#"
            },
            {
              "name": "3DMAX 2021",
              "xun": "https://pan.xunlei.com/s/VOacy33oM6hkmloH0JFby6C9A1?pwd=f5z7#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#"
            },
            {
              "name": "3DMAX 2020",
              "xun": "https://pan.xunlei.com/s/VOacy5H2DC8w5tT6z-dpTg6iA1?pwd=pqqp#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#"
            }
          ]
        },
        {
          "title": "Cinema4D",
          "icon": "icons/cinema.svg",
          "nav": [{
            "name": "C4D 2025",
            "xun": "https://pan.xunlei.com/s/VOacy8vyM6hkmloH0JFbyBW0A1?pwd=nu6a#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "C4D 2024",
            "xun": "https://pan.xunlei.com/s/VOacyBAI-WybmoYVI_MUUObwA1?pwd=ff5v#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "C4D 2023",
            "xun": "https://pan.xunlei.com/s/VOacyDXa1HXP7pn_BAwVXDEWA1?pwd=4e6c#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "C4D R26",
            "xun": "https://pan.xunlei.com/s/VOacyG9Hm3LtvqIKfsnzXAOiA1?pwd=fn73#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Maya",
          "icon": "icons/maya.svg",
          "nav": [
            {
              "name": "Maya 2026",
              "xun": "https://pan.xunlei.com/s/VOacyKxhjNZY3waS8Gq7piURA1?pwd=5ssb#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Maya 2025",
              "xun": "https://pan.xunlei.com/s/VOacyNFtPCB3QpznDWewuHr-A1?pwd=u6vk#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Maya 2024",
              "xun": "https://pan.xunlei.com/s/VOacyPdnBCynPo4VLrHdQ9UeA1?pwd=hmad#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Maya 2023",
              "xun": "https://pan.xunlei.com/s/VOacyS2rGG7fX7tcKYvVLCr1A1?pwd=sndm#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Maya 2022",
              "xun": "https://pan.xunlei.com/s/VOacyUO1A6wW0tTShVr6uKaXA1?pwd=9g6u#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Maya 2020",
              "xun": "https://pan.xunlei.com/s/VOacyaK1IZ3N0b128CaN1IUFA1?pwd=ibi7#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Maya 2019",
              "xun": "https://pan.xunlei.com/s/VOacycl7f9BbRjNuWQMlVSWWA1?pwd=yj69#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Maya 2018",
              "xun": "https://pan.xunlei.com/s/VOacyecIPCB3QpznDWewuWHhA1?pwd=rnpv#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "Blender",
          "icon": "icons/blender.webp",
          "nav": [{
            "name": "blender 4.3.0",
            "xun": "https://pan.xunlei.com/s/VOacylOw-WybmoYVI_MUUmAZA1?pwd=dzq3#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "blender 4.0.2",
            "xun": "https://pan.xunlei.com/s/VOacyn4AP9-EvzQMvTXzZz5OA1?pwd=r8in#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "blender 3.4.1",
            "xun": "https://pan.xunlei.com/s/VOacypBprjmjg3Mugd6n19ctA1?pwd=naqy#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "blender 3.0.1",
            "xun": "https://pan.xunlei.com/s/VOacyrTgQ6eFUQeSh7ORgxJkA1?pwd=a55t#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "blender 2.90.1",
            "xun": "https://pan.xunlei.com/s/VOacyvo-aIlHTn3gCzoYGgN1A1?pwd=emkc#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Rhino",
          "icon": "icons/rhino.svg",
          "nav": [{
            "name": "Rhino8.17",
            "xun": "https://pan.xunlei.com/s/VOacz-WrA6wW0tTShVr6ulu_A1?pwd=i298#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Rhino8.2",
            "xun": "https://pan.xunlei.com/s/VOacz1FUhO5gpMnrIKtxStqsA1?pwd=wm9x#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Rhino7.27",
            "xun": "https://pan.xunlei.com/s/VOacz3SWwoBNdQAoVv0riVo7A1?pwd=j6n3#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Rhino7.16",
            "xun": "https://pan.xunlei.com/s/VOacz6a37TIQptzCoTo2TjDgA1?pwd=57ih#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Rhino7.4",
            "xun": "https://pan.xunlei.com/s/VOacz8wV1HXP7pn_BAwVY2EiA1?pwd=3n5j#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Rhino7.0",
            "xun": "https://pan.xunlei.com/s/VOaczCNcP9-EvzQMvTXz_FLOA1?pwd=nday#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Rhino6.25",
            "xun": "https://pan.xunlei.com/s/VOaczF81ifmWiDsmMwcooMALA1?pwd=imrh#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          ]
        },
      ]
    },
    // 视频后期
    {
      "tab": "视频后期",
      "icon": "",
      "list": [
        {
          "title": "达芬奇 Davinci",
          "icon": "icons/dfq.svg",
          "nav": [
            {
              "name": "DaVinci 19.0",
              "xun": "https://pan.xunlei.com/s/VOad-75PIZ3N0b128CaN2O_fA1?pwd=5zh6#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "DaVinci 18.5",
              "xun": "https://pan.xunlei.com/s/VOad-8rz2_qj_22rkU79oBH0A1?pwd=u7mu#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "DaVinci 18.0",
              "xun": "https://pan.xunlei.com/s/VOad-B8SKq4RtdompKXl4RgWA1?pwd=pgrr#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "DaVinci 17.4",
              "xun": "https://pan.xunlei.com/s/VOad-DwNBCynPo4VLrHdRQ9ZA1?pwd=yd7u#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "CaptureOne",
          "icon": "icons/capture.png",
          "nav": [{
            "name": "capture23",
            "xun": "https://pan.xunlei.com/s/VOad-H7ZFvdahBySrZeOfv5gA1?pwd=55zf#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "capture22",
            "xun": "https://pan.xunlei.com/s/VOad-JcCBCynPo4VLrHdRTrxA1?pwd=3ti3#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "capture21",
            "xun": "https://pan.xunlei.com/s/VOad-LIcDC8w5tT6z-dpVPyUA1?pwd=ffh8#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          ]
        },
      ]
    },
    // 建筑设计
    {
      "tab": "建筑设计",
      "icon": "",
      "list": [
        {
          "title": "AutoCAD",
          "icon": "icons/autocad.svg",
          "nav": [
            {
              "name": "CAD 2026",
              "xun": "https://pan.xunlei.com/s/VOad2-hvdBtjF1UQ5t5KkyNvA1?pwd=i7ui#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2025",
              "xun": "https://pan.xunlei.com/s/VOad2AXyQD5152QkNmOMbAaeA1?pwd=xnhq#",
              // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //"baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2024",
              "xun": "https://pan.xunlei.com/s/VOad2DSOA6wW0tTShVr6yIKJA1?pwd=abc2#",
              //"kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //"baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2023",
              "xun": "https://pan.xunlei.com/s/VOad2G0JPCB3QpznDWewysoEA1?pwd=dzp9#",
              //"kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //"baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2022",
              "xun": "https://pan.xunlei.com/s/VOad2IMh2_qj_22rkU79qnfAA1?pwd=9nu4#",
              //"kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //"baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2021",
              "xun": "https://pan.xunlei.com/s/VOad2KWf7FobphNhKkiXO76uA1?pwd=s2w9#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2020",
              "xun": "https://pan.xunlei.com/s/VOad2MWTQD5152QkNmOMbICmA1?pwd=bxhr#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2019",
              "xun": "https://pan.xunlei.com/s/VOad2P5cjNZY3waS8Gq7t0aFA1?pwd=uzke#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2018",
              "xun": "https://pan.xunlei.com/s/VOad2RDtQD5152QkNmOMbMz9A1?pwd=ae56#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "CAD 2017",
              "xun": "https://pan.xunlei.com/s/VOad2T5HxzQSFI5JyTN9KypkA1?pwd=j8fn#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "Revit",
          "icon": "icons/revit.svg",
          "nav": [
            {
              "name": "Revit 2026",
              "xun": "https://pan.xunlei.com/s/VOad2XNHuthazjpJaKGdQlK0A1?pwd=d27f#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Revit 2025",
              "xun": "https://pan.xunlei.com/s/VOad2bf4CZlotE-eC7vZhASeA1?pwd=gae3#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Revit 2024",
              "xun": "https://pan.xunlei.com/s/VOad2frODC8w5tT6z-dpXx2hA1?pwd=xzhe#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Revit 2023",
              "xun": "https://pan.xunlei.com/s/VOad2hso2jHk-rJYE5hSZU0SA1?pwd=8e4w#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Revit 2021",
              "xun": "https://pan.xunlei.com/s/VOad2kAWf9BbRjNuWQMlZAqoA1?pwd=sqnn#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Revit 2020",
              "xun": "https://pan.xunlei.com/s/VOad2mEP7TIQptzCoTo2XSioA1?pwd=ridt#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Revit 2019",
              "xun": "https://pan.xunlei.com/s/VOad2p7WaIlHTn3gCzoYKAjIA1?pwd=ns86#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Revit 2016",
              "xun": "https://pan.xunlei.com/s/VOad2sK7M6hkmloH0JFc1nNxA1?pwd=xv7t#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "草图大师 Sketchup",
          "icon": "icons/sketchup.svg",
          "nav": [{
            "name": "SU 2025",
            "xun": "https://pan.xunlei.com/s/VOad2wZUdBtjF1UQ5t5Kl_4fA1?pwd=3tak#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "SU 2023",
            "xun": "https://pan.xunlei.com/s/VOad3-dsNwDw1VrWXpVn2DMNA1?pwd=kk8b#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "SU 2022",
            "xun": "https://pan.xunlei.com/s/VOad31jSSWxQy8Lk8daFEAvcA1?pwd=tvp7#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "SU 2021",
            "xun": "https://pan.xunlei.com/s/VOad341RZosOTVHmLAPYE-JcA1?pwd=36gn#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "SU 2020",
            "xun": "https://pan.xunlei.com/s/VOad36Ez2jHk-rJYE5hSZlmBA1?pwd=km8f#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Lumion",
          "icon": "icons/lumion.svg",
          "nav": [{
            "name": "Lumion 12.0",
            "xun": "https://pan.xunlei.com/s/VOad3A6n2jHk-rJYE5hSZnUaA1?pwd=rvr3#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Civil3D",
          "icon": "icons/c3d.webp",
          "nav": [
            {
              "name": "C3D2026",
              "xun": "https://pan.xunlei.com/s/VOad3EE2xN42AQ9BQtikQVz-A1?pwd=8mgs#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "C3D2025",
              "xun": "https://pan.xunlei.com/s/VOad3G3CQD5152QkNmOMcGGQA1?pwd=8v7y#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "C3D2024",
              "xun": "https://pan.xunlei.com/s/VOad3I8qGG7fX7tcKYvVPVxCA1?pwd=8ygn#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "C3D2022",
              "xun": "https://pan.xunlei.com/s/VOad3KTL2_qj_22rkU79rTdlA1?pwd=ztcd#",
              // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "C3D2021",
              "xun": "https://pan.xunlei.com/s/VOad3MGl-WybmoYVI_MUZBJ8A1?pwd=hs6y#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
          ]
        },
        {
          "title": "Tekla",
          "icon": "icons/tekla.png",
          "nav": [{
            "name": "tekla2024",
            "xun": "https://pan.xunlei.com/s/VOad3PfuifmWiDsmMwcosH7gA1?pwd=2wxx#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "tekla2022",
            "xun": "https://pan.xunlei.com/s/VOad3RN8-WybmoYVI_MUZG8xA1?pwd=uiqc#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        }
      ]
    },
    // 工业工程
    {
      "tab": "工业工程",
      "icon": "",
      "list": [
        {
          "title": "Solidworks",
          "icon": "icons/solidworks.svg",
          "nav": [
            {
              "name": "SW2025",
              "xun": "https://pan.xunlei.com/s/VOad5u5XDC8w5tT6z-dp_MfBA1?pwd=5pxa#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "SW2024",
              "xun": "https://pan.xunlei.com/s/VOad5wsPQ3VaGxxCqUSxbLdIA1?pwd=ds2t#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "SW2023",
              "xun": "https://pan.xunlei.com/s/VOad5ykp2jHk-rJYE5hSax5YA1?pwd=dcbu#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "SW2022",
              "xun": "https://pan.xunlei.com/s/VOad60EuhO5gpMnrIKtxYurrA1?pwd=e7zh#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "SW2021",
              "xun": "https://pan.xunlei.com/s/VOad62zxDC8w5tT6z-dp_SpGA1?pwd=v7js#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "SW2020",
              "xun": "https://pan.xunlei.com/s/VOad65nyDck7ghQRlI9SzhsdA1?pwd=i6bh#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "SW2019",
              "xun": "https://pan.xunlei.com/s/VOad67xYxN42AQ9BQtikSlJ4A1?pwd=97wj#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "SW2018",
              "xun": "https://pan.xunlei.com/s/VOad6A9k1HXP7pn_BAwVdq5qA1?pwd=bmnu#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "SW2017",
              "xun": "https://pan.xunlei.com/s/VOad6CGp8mFV8iQP_UrIJUMSA1?pwd=i3ah#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
          ]
        },
        {
          "title": "UG NX",
          "icon": "icons/ug.svg",
          "nav": [{
            "name": "UG 10.0",
            "xun": "https://pan.xunlei.com/s/VOad6K1d-WybmoYVI_MUaKTSA1?pwd=p3eb#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "UG 12.0",
            "xun": "https://pan.xunlei.com/s/VOad6LzJBCynPo4VLrHdWZVLA1?pwd=f42a#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "UG2000",
            "xun": "https://pan.xunlei.com/s/VOad6Nmzf9BbRjNuWQMlb49EA1?pwd=73ci#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "UG2206",
            "xun": "https://pan.xunlei.com/s/VOad6PjzjNZY3waS8Gq7w3hBA1?pwd=wa7z#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "UG2306",
            "xun": "https://pan.xunlei.com/s/VOad6SOr2jHk-rJYE5hSbIJjA1?pwd=75vt#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "UG2406",
            "xun": "https://pan.xunlei.com/s/VOad6Uby2jHk-rJYE5hSbJa4A1?pwd=7tfv#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "UG2312",
            "xun": "https://pan.xunlei.com/s/VOad6Wfhm3LtvqIKfsnzdMIdA1?pwd=gzds#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "UG2412",
            "xun": "https://pan.xunlei.com/s/VOad6ZAnP9-EvzQMvTXzfPvlA1?pwd=jktx#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          ]
        },
        {
          "title": "TIA Portal(博图)",
          "icon": "icons/portal.png",
          "nav": [
            {
              "name": "博图 v20",
              "xun": "https://pan.xunlei.com/s/VOad6h1bDck7ghQRlI9T-MiZA1?pwd=znaj#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "博图 v19",
              "xun": "https://pan.xunlei.com/s/VOad6f5Xf9BbRjNuWQMlbEzuA1?pwd=su45#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "博图 v18",
              "xun": "https://pan.xunlei.com/s/VOad6dELM6hkmloH0JFc5-3dA1?pwd=57hc#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "博图 v17",
              "xun": "https://pan.xunlei.com/s/VOad6bI2P9-EvzQMvTXzfRSsA1?pwd=i9ix#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "Mastercam",
          "icon": "icons/mastercam.png",
          "nav": [{
            "name": "Mastercam 2025",
            "xun": "https://pan.xunlei.com/s/VOad6k5ovklTs6XhAU8tSq9ZA1?pwd=c3gz#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Mastercam 2024",
            "xun": "https://pan.xunlei.com/s/VOad6lckrjmjg3Mugd6n7YYWA1?pwd=96pd#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          ]
        },
        {
          "title": "ANSYS",
          "icon": "icons/ansys.png",
          "nav": [{
            "name": "ANSYS 2024 R1",
            "xun": "https://pan.xunlei.com/s/VOad6p1jFvdahBySrZeOlV8vA1?pwd=wh9c#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "ANSYS 2023 R2",
            "xun": "https://pan.xunlei.com/s/VOad6qcVA6wW0tTShVr70m4HA1?pwd=a4fj#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          ]
        },
      ]
    },
    // 数据分析
    {
      "tab": "数据分析",
      "icon": "",
      "list": [
        {
          "title": "MATLAB",
          "icon": "icons/matlab.svg",
          "nav": [
            {
              "name": "matlab 2021a",
              "xun": "https://pan.xunlei.com/s/VOadAddC7FobphNhKkiXUiE1A1?pwd=3uim#",
              "kuake": "https://pan.quark.cn/s/08ff4a6ccf08",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/19_mFZn-XcZCLQc7aFeHhCA?pwd=1111",       //百度模块 
            },
            {
              "name": "matlab 2022b",
              "xun": "https://pan.xunlei.com/s/VOadAkndNwDw1VrWXpVn8bNaA1?pwd=6jqd#",
              "kuake": "https://pan.quark.cn/s/ca3962a69629",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/19THaKZ-Juwn_qX6V3TOk-Q?pwd=1111",       //百度模块 
            },
            {
              "name": "matlab 2023a",
              "xun": "https://pan.xunlei.com/s/VOadAn1cIZ3N0b128CaNAo9PA1?pwd=h8n8#",
              "kuake": "https://pan.quark.cn/s/906d550a0c2a",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/1MzERuV3EZP3QX7Scido_QA?pwd=1111",       //百度模块 
            },
            {
              "name": "matlab 2024b",
              "xun": "https://pan.xunlei.com/s/VOadAonTxN42AQ9BQtikW5qzA1?pwd=fr5e#",
              "kuake": "https://pan.quark.cn/s/ee186b5a4f64",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/1pwaE-Y2tH79tKZhYM7kdaw?pwd=1111",       //百度模块 
            },
            {
              "name": "matlab 2025a",
              "xun": "https://pan.xunlei.com/s/VOadAqs5uthazjpJaKGdYk4AA1?pwd=86jb#",
              "kuake": "https://pan.quark.cn/s/fcbf648d51b1",      //夸克模块
             // "baidu": " https://pan.baidu.com/s/16nFYG9_HOzNCwiQ8cnnP0A?pwd=1111",       //百度模块 
            }]
        },
        {
          "title": "Maple",
          "icon": "icons/maple.svg",
          "nav": [{
            "name": "Maple2024",
            "xun": "https://pan.xunlei.com/s/VOadAuwkSWxQy8Lk8daFKFyYA1?pwd=x7kr#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Maple2023",
            "xun": "https://pan.xunlei.com/s/VOadAwgCA6wW0tTShVr73bQpA1?pwd=8ffa#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Maple2022",
            "xun": "https://pan.xunlei.com/s/VOadAyfT-WybmoYVI_MUe1LmA1?pwd=3svm#",
            //"kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //"baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Maple2021",
            "xun": "https://pan.xunlei.com/s/VOadB-L3Kq4RtdompKXlDrdcA1?pwd=eesh#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Origin",
          "icon": "icons/origin.svg",
          "nav": [{
            "name": "Origin 2024",
            "xun": "https://pan.xunlei.com/s/VOadB2cZQ6eFUQeSh7ORr8bSA1?pwd=mmx8#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Origin 2019",
            "xun": "https://pan.xunlei.com/s/VOadBFitDC8w5tT6z-dpdei_A1?pwd=wbiq#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Origin 2018",
            "xun": "https://pan.xunlei.com/s/VOadBHMYCZlotE-eC7vZnhx0A1?pwd=sf6b#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Origin 2017",
            "xun": "https://pan.xunlei.com/s/VOadBIulm3LtvqIKfsnzgco-A1?pwd=m74v#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Origin 2016",
            "xun": "https://pan.xunlei.com/s/VOadBKaJ7FobphNhKkiXVHppA1?pwd=m6wv#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Origin 2015",
            "xun": "https://pan.xunlei.com/s/VOadBMUrrjmjg3Mugd6nB7XMA1?pwd=izti#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
      ]
    },
    // 电子电路
    {
      "tab": "电子电路",
      "icon": "",
      "list": [
        {
          "title": "Altium Designer",
          "icon": "icons/designer.svg",
          "nav": [
            {
              "name": "AD25",
              "xun": "https://pan.xunlei.com/s/VOadCf5lJbNjML6dcS8-FiFjA1?pwd=s24z#",
              "kuake": "https://pan.quark.cn/s/df760089e314",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/1BtSKkYLa307cX1t_yEK9bA?pwd=1111",       //百度模块 
            },
            {
              "name": "AD24",
              "xun": "https://pan.xunlei.com/s/VOadCh5zA6wW0tTShVr759WYA1?pwd=yiq8#",
              "kuake": "https://pan.quark.cn/s/85b15e8d4386",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/17tlDrgnK0zmWM0SN2SAmjw?pwd=1111",       //百度模块 
            },
            {
              "name": "AD23",
              "xun": "https://pan.xunlei.com/s/VOadCilqZosOTVHmLAPYLe_CA1?pwd=qhmv#",
              "kuake": "https://pan.quark.cn/s/47b49875fb00",      //夸克模块
            // // "baidu": "https://pan.baidu.com/s/11AS371ISh2eJIck6b564sQ?pwd=1111",       //百度模块 
            },
            {
              "name": "AD22",
              "xun": "https://pan.xunlei.com/s/VOadCkUzKq4RtdompKXlF9zSA1?pwd=qgth#",
              "kuake": "https://pan.quark.cn/s/5a230d79ac65",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/17SwoGkhn2fsuJlUK8S2esw?pwd=1111",       //百度模块 
            },
            {
              "name": "AD21",
              "xun": "https://pan.xunlei.com/s/VOadCmm5dBtjF1UQ5t5Kt7yGA1?pwd=gqhz#",
              "kuake": "https://pan.quark.cn/s/07578d4b6bb1",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/1Pvkx5RDYw9gfB1h6_Alo1w?pwd=1111",       //百度模块 
            },
            {
              "name": "AD20",
              "xun": "https://pan.xunlei.com/s/VOadCpUo2jHk-rJYE5hSgcUDA1?pwd=gmbc#",
              "kuake": "https://pan.quark.cn/s/71bd53372713",      //夸克模块
            //  "baidu": "https://pan.baidu.com/s/1aCK5-TUF_IsBBu9U5SGkBA?pwd=1111",       //百度模块 
            }]
        },
        {
          "title": "Eplan",
          "icon": "icons/eplan.png",
          "nav": [{
            "name": "Eplan2024",
            "xun": "https://pan.xunlei.com/s/VOadCsEY8mFV8iQP_UrIOMBBA1?pwd=nvyz#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Eplan2023",
            "xun": "https://pan.xunlei.com/s/VOadCu-4jNZY3waS8Gq805bUA1?pwd=9xyc#",
            // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Eplan2022",
            "xun": "https://pan.xunlei.com/s/VOadCwI4uthazjpJaKGd_3HgA1?pwd=t3jj#",
            //////  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Eplan2.9",
            "xun": "https://pan.xunlei.com/s/VOadCzHFQD5152QkNmOMjOU8A1?pwd=4zhv#",
            //////  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Eplan2.7",
            "xun": "https://pan.xunlei.com/s/VOadD0NtxN42AQ9BQtikXmzWA1?pwd=9jxz#",
            //////  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Eplan2.6",
            "xun": "https://pan.xunlei.com/s/VOadD2RGBCynPo4VLrHdaPHhA1?pwd=m5hh#",
            ////// "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          {
            "name": "Eplan2.5",
            "xun": "https://pan.xunlei.com/s/VOadD4grwoBNdQAoVv0rtqVJA1?pwd=24m2#",
            //////  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          },
          ]
        },
        {
          "title": "Multisim",
          "icon": "icons/multisim.svg",
          "nav": [{
            "name": "Multisim14.3",
            "xun": "https://pan.xunlei.com/s/VOadD72UA6wW0tTShVr75P3aA1?pwd=7dvc#",
            //// "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            ////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Proteus",
          "icon": "icons/proteus.svg",
          "nav": [{
            "name": "Proteus.17",
            "xun": "https://pan.xunlei.com/s/VOadD9PPvklTs6XhAU8tXMgmA1?pwd=mha6#",
            //// "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            ////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Keil5",
          "icon": "icons/keil5.png",
          "nav": [{
            "name": "Keil MDK 5.14",
            "xun": "https://pan.xunlei.com/s/VOadDBlZDC8w5tT6z-dpewRXA1?pwd=z6ud#",
            ////  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            ////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }
          ]
        }
      ]
    },
    // 编程开发
    {
      "tab": "编程开发",
      "icon": "",
      "list": [
        {
          "title": "Dev-c++",
          "icon": "icons/dev.png",
          "nav": [{
            "name": "Dev-c++5.11",
            "xun": "https://pan.xunlei.com/s/VOadGw8t-WybmoYVI_MUjI-NA1?pwd=jfmg#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "AxureRP",
          "icon": "icons/axure.png",
          "nav": [{
            "name": "Axure9",
            "xun": "https://pan.xunlei.com/s/VOadGz0lwoBNdQAoVv0rweb-A1?pwd=iwt7#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Visual Studio Code",
          "icon": "icons/vscode.png",
          "nav": [
            {
              "name": "VScode 1.85.0",
              "xun": "https://pan.xunlei.com/s/VOadGlOKuthazjpJaKGdbyqxA1?pwd=vmi8#",
              // "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "VScode 1.56.2",
              "xun": "https://pan.xunlei.com/s/VOadGnXUBEI3y3FWf4Obb8GkA1?pwd=5v9r#",
              //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "Pycharm",
          "icon": "icons/pycharm.svg",
          "nav": [
            {
              "name": "Pycharm2024",
              "xun": "https://pan.xunlei.com/s/VOadH3TLuthazjpJaKGdcEDzA1?pwd=67f4#",
              ////  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              ////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Pycharm2023",
              "xun": "https://pan.xunlei.com/s/VOadH1JPdBtjF1UQ5t5KwftmA1?pwd=fnvh#",
              ////  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              ////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "Pycharm2020",
              "xun": "https://pan.xunlei.com/s/VOadH5ZS-WybmoYVI_MUjPKdA1?pwd=iaaj#",
              ////  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              ////  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }]
        },
        {
          "title": "Clion",
          "icon": "icons/clion.svg",
          "nav": [{
            "name": "Clion2023",
            "xun": "https://pan.xunlei.com/s/VOadH8OjDC8w5tT6z-dphmafA1?pwd=yi4c#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Goland",
          "icon": "icons/goland.svg",
          "nav": [{
            "name": "Goland2023",
            "xun": "https://pan.xunlei.com/s/VOadHBq3CZlotE-eC7vZsH2bA1?pwd=6fdn#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "WebStorm",
          "icon": "icons/webstorm.svg",
          "nav": [{
            "name": "WebStorm2023",
            "xun": "https://pan.xunlei.com/s/VOadHEWO8mFV8iQP_UrIRTM8A1?pwd=2qkz#",
            //   "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Phpstorm",
          "icon": "icons/phpstorm.svg",
          "nav": [{
            "name": "Phpstorm2023",
            "xun": "https://pan.xunlei.com/s/VOadHGwW8mFV8iQP_UrIRU_2A1?pwd=jejc#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Intellij IDEA",
          "icon": "icons/idea.svg",
          "nav": [{
            "name": "IDEA2023",
            "xun": "https://pan.xunlei.com/s/VOadHJq48mFV8iQP_UrIRWC_A1?pwd=kvzj#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            //  "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        },
        {
          "title": "Rider",
          "icon": "icons/rider.svg",
          "nav": [{
            "name": "Rider2023",
            "xun": "https://pan.xunlei.com/s/VOadHMd1jNZY3waS8Gq83CNGA1?pwd=anta#",
            //  "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
            // "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
          }]
        }
      ]
    },
    // 其他
    /*{
     "tab": "其他",
      "icon": "",
      "list": [
        {
          "title": "ArcGIS",
          "icon": "icons/arcgis.png",
          "nav": [
            {
              "name": "GIS10.8",
              "xun": "https://pan.xunlei.com/s/VOMFhKFHVEuF6Dl_TqAzvOYpA1?pwd=5xh7#",
              "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "GIS10.7",
              "xun": "https://pan.xunlei.com/s/VOMFhQNTYMgeqL5xXGb0aJcNA1?pwd=jjd7#",
              "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "GIS10.5",
              "xun": "https://pan.xunlei.com/s/VOMFhWv_mcmZpj_PYCof6XunA1?pwd=nqq7#",
              "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "GIS10.4",
              "xun": "https://pan.xunlei.com/s/VOMFhgbrHStKNh9aC4zmzxAEA1?pwd=cv9d#",
              "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            },
            {
              "name": "GIS10.2",
              "xun": "https://pan.xunlei.com/s/VOMFhlwYrDRl7Q9YoeneUvawA1?pwd=rics#",
              "kuake": "https://pan.quark.cn/s/8d9e3c2fc39e",      //夸克模块
              "baidu": "https://pan.xunlei.com/s/VOMCdKpMcnUPR3kcp26AFFunA1?pwd=67b6#",       //百度模块 
            }
          ]
        }
      ]
    }*/
  ]
