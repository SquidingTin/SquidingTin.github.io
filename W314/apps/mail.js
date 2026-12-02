export const mail = {
	html: `
<!DOCTYPE html>
<html>
<head>
    <style>
    body {
        margin: 0;
        font-family: "Courier New", monospace;
        background: #3b2f2f;
        color: white;
        background-image: linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url("blocks/Ender_Chest_top_block.png");
        background-size: 64px 64px;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        overflow: hidden;
    }

    .mailbox {
        width: 90vw;
        height: 80vh;
        background: rgba(0,0,0,0.6);
        border: 4px solid #2e7d32;
        display: flex;
        overflow: hidden;
        align-items: stretch;
    }

    input[type="radio"] {
        display: none;
    }

    .categories {
        width: 180px;
        border-right: 3px solid #1b5e20;
        background: rgba(0,0,0,0.3);
        display: flex;
        flex-direction: column;
        overflow-y: auto;
        height: 100%;
    }

    .categories label {
        padding: 15px;
        cursor: pointer;
        border-bottom: 1px solid #2e7d32;
    }

    .categories label:hover {
        background: rgba(46,125,50,0.4);
    }

    .categories label.sub-label {
        padding: 5px !important;
        padding-left: 10px;
        font-size: 13px;
    }

    .inbox {
        width: 300px;
        border-right: 3px solid #1b5e20;
        overflow-y: auto;
    }

    .mail {
        display: block;
        padding: 15px;
        cursor: pointer;
        border-bottom: 1px solid #2e7d32;
        background: rgba(0,0,0,0.15);
    }

    .mail:hover {
        background: rgba(46,125,50,0.4);
    }

    .mail-title { font-weight: bold; }
    .mail-sub { color: #ccc; font-size: 14px; }

    .viewer {
        flex: 1;
        padding: 20px;
        overflow-y: auto;
    }

    .viewer-panel { display: none; }

    h2 { color: #ff5555; margin-top: 0; }

    .mail.spam { font-style: italic; }
    .mail.trash { opacity: 0.6; font-style: italic; }

    #none:checked ~ .viewer .default { display: block; }
    .mail-images {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: flex-start;
    }

    /* SIDE LAYOUT (left/right image positioning) */
    .mail-layout.side {
        display: flex;
        gap: 20px;
        align-items: flex-start;
    }

    /* IMAGE CONTAINERS */
    .mail-images.left,
    .mail-images.right {
        width: 35%;
        flex-shrink: 0;
    }

    .mail-images.left img,
    .mail-images.right img {
        width: 100%;
        height: auto;
        object-fit: cover;
    }

    /* TOP / BOTTOM SPACING */
    .mail-images.top {
        margin-bottom: 15px;
    }

    .mail-images.bottom {
        margin-top: 15px;
    }

    /* IMAGE STYLING */
    .mail-images img {
        display: block;
        max-width: 100%;
        height: auto;
        margin-bottom: 10px;
    }

    /* CONTENT AREA */
    .mail-content {
        flex: 1;
        min-width: 0;
    }


    #m1:checked ~ .viewer .m1 {
        display: block;
    }


    #m2:checked ~ .viewer .m2 {
        display: block;
    }


    #m3:checked ~ .viewer .m3 {
        display: block;
    }


    #m4:checked ~ .viewer .m4 {
        display: block;
    }


    #m5:checked ~ .viewer .m5 {
        display: block;
    }


    #m6:checked ~ .viewer .m6 {
        display: block;
    }


    #m7:checked ~ .viewer .m7 {
        display: block;
    }


    #m8:checked ~ .viewer .m8 {
        display: block;
    }


    #m9:checked ~ .viewer .m9 {
        display: block;
    }


    #m10:checked ~ .viewer .m10 {
        display: block;
    }


    #m11:checked ~ .viewer .m11 {
        display: block;
    }


    #m12:checked ~ .viewer .m12 {
        display: block;
    }


    #m13:checked ~ .viewer .m13 {
        display: block;
    }


    #m14:checked ~ .viewer .m14 {
        display: block;
    }


    #m15:checked ~ .viewer .m15 {
        display: block;
    }


    #m16:checked ~ .viewer .m16 {
        display: block;
    }


    #m17:checked ~ .viewer .m17 {
        display: block;
    }


    #m18:checked ~ .viewer .m18 {
        display: block;
    }


    #m19:checked ~ .viewer .m19 {
        display: block;
    }


    #m20:checked ~ .viewer .m20 {
        display: block;
    }


    #m21:checked ~ .viewer .m21 {
        display: block;
    }


    #m22:checked ~ .viewer .m22 {
        display: block;
    }


    #m23:checked ~ .viewer .m23 {
        display: block;
    }


    #m24:checked ~ .viewer .m24 {
        display: block;
    }


    #m25:checked ~ .viewer .m25 {
        display: block;
    }


    #m26:checked ~ .viewer .m26 {
        display: block;
    }


    #m27:checked ~ .viewer .m27 {
        display: block;
    }


    #m28:checked ~ .viewer .m28 {
        display: block;
    }


    #m29:checked ~ .viewer .m29 {
        display: block;
    }


    #m30:checked ~ .viewer .m30 {
        display: block;
    }


    #m31:checked ~ .viewer .m31 {
        display: block;
    }


    #m32:checked ~ .viewer .m32 {
        display: block;
    }


    #m33:checked ~ .viewer .m33 {
        display: block;
    }


    #m34:checked ~ .viewer .m34 {
        display: block;
    }


    #m35:checked ~ .viewer .m35 {
        display: block;
    }


    #m36:checked ~ .viewer .m36 {
        display: block;
    }


    #m37:checked ~ .viewer .m37 {
        display: block;
    }


    #m38:checked ~ .viewer .m38 {
        display: block;
    }


    #m39:checked ~ .viewer .m39 {
        display: block;
    }


    #m40:checked ~ .viewer .m40 {
        display: block;
    }


    #m41:checked ~ .viewer .m41 {
        display: block;
    }


    #m42:checked ~ .viewer .m42 {
        display: block;
    }


    #m43:checked ~ .viewer .m43 {
        display: block;
    }


    #m44:checked ~ .viewer .m44 {
        display: block;
    }


    #m45:checked ~ .viewer .m45 {
        display: block;
    }


    #m46:checked ~ .viewer .m46 {
        display: block;
    }


    #m47:checked ~ .viewer .m47 {
        display: block;
    }


    #m48:checked ~ .viewer .m48 {
        display: block;
    }


    #m49:checked ~ .viewer .m49 {
        display: block;
    }


    #m50:checked ~ .viewer .m50 {
        display: block;
    }


    #m51:checked ~ .viewer .m51 {
        display: block;
    }


    #m52:checked ~ .viewer .m52 {
        display: block;
    }


    #m53:checked ~ .viewer .m53 {
        display: block;
    }


    #m54:checked ~ .viewer .m54 {
        display: block;
    }


    #m55:checked ~ .viewer .m55 {
        display: block;
    }


    #m56:checked ~ .viewer .m56 {
        display: block;
    }


    #m57:checked ~ .viewer .m57 {
        display: block;
    }


    #m58:checked ~ .viewer .m58 {
        display: block;
    }


    #m59:checked ~ .viewer .m59 {
        display: block;
    }


    #m60:checked ~ .viewer .m60 {
        display: block;
    }


    #m61:checked ~ .viewer .m61 {
        display: block;
    }


    #m62:checked ~ .viewer .m62 {
        display: block;
    }


    #m63:checked ~ .viewer .m63 {
        display: block;
    }


    #m64:checked ~ .viewer .m64 {
        display: block;
    }


    #m65:checked ~ .viewer .m65 {
        display: block;
    }


    #m66:checked ~ .viewer .m66 {
        display: block;
    }


    #m67:checked ~ .viewer .m67 {
        display: block;
    }


    #m68:checked ~ .viewer .m68 {
        display: block;
    }


    #m69:checked ~ .viewer .m69 {
        display: block;
    }


    #m70:checked ~ .viewer .m70 {
        display: block;
    }


    #m71:checked ~ .viewer .m71 {
        display: block;
    }


    #m72:checked ~ .viewer .m72 {
        display: block;
    }


    #m73:checked ~ .viewer .m73 {
        display: block;
    }


    #m74:checked ~ .viewer .m74 {
        display: block;
    }


    #m75:checked ~ .viewer .m75 {
        display: block;
    }


    #m76:checked ~ .viewer .m76 {
        display: block;
    }


    #m77:checked ~ .viewer .m77 {
        display: block;
    }


    #m78:checked ~ .viewer .m78 {
        display: block;
    }


    #m79:checked ~ .viewer .m79 {
        display: block;
    }


    #m80:checked ~ .viewer .m80 {
        display: block;
    }


    #m81:checked ~ .viewer .m81 {
        display: block;
    }


    #m82:checked ~ .viewer .m82 {
        display: block;
    }


    #m83:checked ~ .viewer .m83 {
        display: block;
    }


    #m84:checked ~ .viewer .m84 {
        display: block;
    }


    #m85:checked ~ .viewer .m85 {
        display: block;
    }


    #m86:checked ~ .viewer .m86 {
        display: block;
    }


    #m87:checked ~ .viewer .m87 {
        display: block;
    }


    #m88:checked ~ .viewer .m88 {
        display: block;
    }


    #m89:checked ~ .viewer .m89 {
        display: block;
    }


    #m90:checked ~ .viewer .m90 {
        display: block;
    }


    #m91:checked ~ .viewer .m91 {
        display: block;
    }


    #m92:checked ~ .viewer .m92 {
        display: block;
    }


    #m93:checked ~ .viewer .m93 {
        display: block;
    }


    #m94:checked ~ .viewer .m94 {
        display: block;
    }


    #m95:checked ~ .viewer .m95 {
        display: block;
    }


    #m96:checked ~ .viewer .m96 {
        display: block;
    }


    #m97:checked ~ .viewer .m97 {
        display: block;
    }


    #m98:checked ~ .viewer .m98 {
        display: block;
    }


    #m99:checked ~ .viewer .m99 {
        display: block;
    }


    #m100:checked ~ .viewer .m100 {
        display: block;
    }


    #m101:checked ~ .viewer .m101 {
        display: block;
    }


    #m102:checked ~ .viewer .m102 {
        display: block;
    }


    #m103:checked ~ .viewer .m103 {
        display: block;
    }


    #m104:checked ~ .viewer .m104 {
        display: block;
    }


    #m105:checked ~ .viewer .m105 {
        display: block;
    }


    #m106:checked ~ .viewer .m106 {
        display: block;
    }


    #m107:checked ~ .viewer .m107 {
        display: block;
    }


    #m108:checked ~ .viewer .m108 {
        display: block;
    }


    #m109:checked ~ .viewer .m109 {
        display: block;
    }


    #m110:checked ~ .viewer .m110 {
        display: block;
    }


    #m111:checked ~ .viewer .m111 {
        display: block;
    }


    #m112:checked ~ .viewer .m112 {
        display: block;
    }


    #m113:checked ~ .viewer .m113 {
        display: block;
    }


    #m114:checked ~ .viewer .m114 {
        display: block;
    }


    #m115:checked ~ .viewer .m115 {
        display: block;
    }


    #m116:checked ~ .viewer .m116 {
        display: block;
    }


    #m117:checked ~ .viewer .m117 {
        display: block;
    }


    #m118:checked ~ .viewer .m118 {
        display: block;
    }


    #m119:checked ~ .viewer .m119 {
        display: block;
    }


    #m120:checked ~ .viewer .m120 {
        display: block;
    }


    #m121:checked ~ .viewer .m121 {
        display: block;
    }


    #m122:checked ~ .viewer .m122 {
        display: block;
    }


    #m123:checked ~ .viewer .m123 {
        display: block;
    }


    #m124:checked ~ .viewer .m124 {
        display: block;
    }


    #m125:checked ~ .viewer .m125 {
        display: block;
    }


    #m126:checked ~ .viewer .m126 {
        display: block;
    }


    #m127:checked ~ .viewer .m127 {
        display: block;
    }


    #m128:checked ~ .viewer .m128 {
        display: block;
    }


    #m129:checked ~ .viewer .m129 {
        display: block;
    }


    #m130:checked ~ .viewer .m130 {
        display: block;
    }


    #m131:checked ~ .viewer .m131 {
        display: block;
    }


    #m132:checked ~ .viewer .m132 {
        display: block;
    }


    #m133:checked ~ .viewer .m133 {
        display: block;
    }


    #m134:checked ~ .viewer .m134 {
        display: block;
    }


    #m135:checked ~ .viewer .m135 {
        display: block;
    }


    #m136:checked ~ .viewer .m136 {
        display: block;
    }


    #m137:checked ~ .viewer .m137 {
        display: block;
    }


    #m138:checked ~ .viewer .m138 {
        display: block;
    }


    #m139:checked ~ .viewer .m139 {
        display: block;
    }


    #m140:checked ~ .viewer .m140 {
        display: block;
    }


    #m141:checked ~ .viewer .m141 {
        display: block;
    }


    #m142:checked ~ .viewer .m142 {
        display: block;
    }


    #m143:checked ~ .viewer .m143 {
        display: block;
    }


    #m144:checked ~ .viewer .m144 {
        display: block;
    }


    #m145:checked ~ .viewer .m145 {
        display: block;
    }


    #m146:checked ~ .viewer .m146 {
        display: block;
    }


    #m147:checked ~ .viewer .m147 {
        display: block;
    }


    #m148:checked ~ .viewer .m148 {
        display: block;
    }


    #m149:checked ~ .viewer .m149 {
        display: block;
    }


    #m150:checked ~ .viewer .m150 {
        display: block;
    }


    #m151:checked ~ .viewer .m151 {
        display: block;
    }


    #m152:checked ~ .viewer .m152 {
        display: block;
    }


    #m153:checked ~ .viewer .m153 {
        display: block;
    }


    #m154:checked ~ .viewer .m154 {
        display: block;
    }


    #m155:checked ~ .viewer .m155 {
        display: block;
    }


    #m156:checked ~ .viewer .m156 {
        display: block;
    }


    #m157:checked ~ .viewer .m157 {
        display: block;
    }


    #m158:checked ~ .viewer .m158 {
        display: block;
    }


    #m159:checked ~ .viewer .m159 {
        display: block;
    }


    #m160:checked ~ .viewer .m160 {
        display: block;
    }


    #m161:checked ~ .viewer .m161 {
        display: block;
    }


    #m162:checked ~ .viewer .m162 {
        display: block;
    }


    #m163:checked ~ .viewer .m163 {
        display: block;
    }


    #m164:checked ~ .viewer .m164 {
        display: block;
    }


    #m165:checked ~ .viewer .m165 {
        display: block;
    }


    #m166:checked ~ .viewer .m166 {
        display: block;
    }


    #m167:checked ~ .viewer .m167 {
        display: block;
    }


    #m168:checked ~ .viewer .m168 {
        display: block;
    }


    #m169:checked ~ .viewer .m169 {
        display: block;
    }


    #m170:checked ~ .viewer .m170 {
        display: block;
    }


    #m171:checked ~ .viewer .m171 {
        display: block;
    }


    #m172:checked ~ .viewer .m172 {
        display: block;
    }


    #m173:checked ~ .viewer .m173 {
        display: block;
    }


    #m174:checked ~ .viewer .m174 {
        display: block;
    }


    #m175:checked ~ .viewer .m175 {
        display: block;
    }


    #m176:checked ~ .viewer .m176 {
        display: block;
    }


    #m177:checked ~ .viewer .m177 {
        display: block;
    }


    #m178:checked ~ .viewer .m178 {
        display: block;
    }


    #m179:checked ~ .viewer .m179 {
        display: block;
    }


    #m180:checked ~ .viewer .m180 {
        display: block;
    }


    #m181:checked ~ .viewer .m181 {
        display: block;
    }


    #m182:checked ~ .viewer .m182 {
        display: block;
    }


    #m183:checked ~ .viewer .m183 {
        display: block;
    }


    #m184:checked ~ .viewer .m184 {
        display: block;
    }


    #cat-all:checked ~ .inbox .mail {
        display: none;
    }

    #cat-all:checked ~ .inbox .mail:not(.spam):not(.trash) {
        display: block;
    }


    #cat-news:checked ~ .inbox .mail {
        display: none;
    }

    #cat-news:checked ~ .inbox .mail.news {
        display: block;
    }


    #cat-updates:checked ~ .inbox .mail {
        display: none;
    }

    #cat-updates:checked ~ .inbox .mail.updates {
        display: block;
    }


    #cat-promotional:checked ~ .inbox .mail {
        display: none;
    }

    #cat-promotional:checked ~ .inbox .mail.promotional {
        display: block;
    }


    #cat-spam:checked ~ .inbox .mail {
        display: none;
    }

    #cat-spam:checked ~ .inbox .mail.spam {
        display: block;
    }


    #cat-trash:checked ~ .inbox .mail {
        display: none;
    }

    #cat-trash:checked ~ .inbox .mail.trash {
        display: block;
    }


    #sub-Icy_News:checked ~ .inbox .mail:not(.Icy_News) {
        display: none;
    }


    #sub-The_Daily_Mesa:checked ~ .inbox .mail:not(.The_Daily_Mesa) {
        display: none;
    }


    #sub-The_Daily_Spruce:checked ~ .inbox .mail:not(.The_Daily_Spruce) {
        display: none;
    }


    #sub-International_News_Network:checked ~ .inbox .mail:not(.International_News_Network) {
        display: none;
    }


    #sub-Slime_Times:checked ~ .inbox .mail:not(.Slime_Times) {
        display: none;
    }


    #sub-Mushroom_Times:checked ~ .inbox .mail:not(.Mushroom_Times) {
        display: none;
    }


    #sub-Cactus_News:checked ~ .inbox .mail:not(.Cactus_News) {
        display: none;
    }


    #sub-Acorn:checked ~ .inbox .mail:not(.Acorn) {
        display: none;
    }


    #sub-Cherry_Bomb:checked ~ .inbox .mail:not(.Cherry_Bomb) {
        display: none;
    }


    #sub-Mesa_Times:checked ~ .inbox .mail:not(.Mesa_Times) {
        display: none;
    }


    #sub-Murkland_Times:checked ~ .inbox .mail:not(.Murkland_Times) {
        display: none;
    }


    #sub-Fatui:checked ~ .inbox .mail:not(.Fatui) {
        display: none;
    }


    #sub-Glacial_Press:checked ~ .inbox .mail:not(.Glacial_Press) {
        display: none;
    }


    #sub-Great_Sylven:checked ~ .inbox .mail:not(.Great_Sylven) {
        display: none;
    }


    #sub-Bedrock_Chronicle:checked ~ .inbox .mail:not(.Bedrock_Chronicle) {
        display: none;
    }

    </style>

    <div class="mailbox">

    <input type="radio" name="category" id="cat-all" checked>
    <input type="radio" name="category" id="cat-news">
    <input type="radio" name="category" id="cat-updates">
    <input type="radio" name="category" id="cat-promotional">
    <input type="radio" name="category" id="cat-spam">
    <input type="radio" name="category" id="cat-trash">
    <input type="radio" name="category" id="sub-Icy_News">
    <input type="radio" name="category" id="sub-The_Daily_Mesa">
    <input type="radio" name="category" id="sub-The_Daily_Spruce">
    <input type="radio" name="category" id="sub-International_News_Network">
    <input type="radio" name="category" id="sub-Slime_Times">
    <input type="radio" name="category" id="sub-Mushroom_Times">
    <input type="radio" name="category" id="sub-Cactus_News">
    <input type="radio" name="category" id="sub-Acorn">
    <input type="radio" name="category" id="sub-Cherry_Bomb">
    <input type="radio" name="category" id="sub-Mesa_Times">
    <input type="radio" name="category" id="sub-Murkland_Times">
    <input type="radio" name="category" id="sub-Fatui">
    <input type="radio" name="category" id="sub-Glacial_Press">
    <input type="radio" name="category" id="sub-Great_Sylven">
    <input type="radio" name="category" id="sub-Bedrock_Chronicle">
    <input type="radio" name="mail" id="none" checked>
    <input type="radio" name="mail" id="m1">
    <input type="radio" name="mail" id="m2">
    <input type="radio" name="mail" id="m3">
    <input type="radio" name="mail" id="m4">
    <input type="radio" name="mail" id="m5">
    <input type="radio" name="mail" id="m6">
    <input type="radio" name="mail" id="m7">
    <input type="radio" name="mail" id="m8">
    <input type="radio" name="mail" id="m9">
    <input type="radio" name="mail" id="m10">
    <input type="radio" name="mail" id="m11">
    <input type="radio" name="mail" id="m12">
    <input type="radio" name="mail" id="m13">
    <input type="radio" name="mail" id="m14">
    <input type="radio" name="mail" id="m15">
    <input type="radio" name="mail" id="m16">
    <input type="radio" name="mail" id="m17">
    <input type="radio" name="mail" id="m18">
    <input type="radio" name="mail" id="m19">
    <input type="radio" name="mail" id="m20">
    <input type="radio" name="mail" id="m21">
    <input type="radio" name="mail" id="m22">
    <input type="radio" name="mail" id="m23">
    <input type="radio" name="mail" id="m24">
    <input type="radio" name="mail" id="m25">
    <input type="radio" name="mail" id="m26">
    <input type="radio" name="mail" id="m27">
    <input type="radio" name="mail" id="m28">
    <input type="radio" name="mail" id="m29">
    <input type="radio" name="mail" id="m30">
    <input type="radio" name="mail" id="m31">
    <input type="radio" name="mail" id="m32">
    <input type="radio" name="mail" id="m33">
    <input type="radio" name="mail" id="m34">
    <input type="radio" name="mail" id="m35">
    <input type="radio" name="mail" id="m36">
    <input type="radio" name="mail" id="m37">
    <input type="radio" name="mail" id="m38">
    <input type="radio" name="mail" id="m39">
    <input type="radio" name="mail" id="m40">
    <input type="radio" name="mail" id="m41">
    <input type="radio" name="mail" id="m42">
    <input type="radio" name="mail" id="m43">
    <input type="radio" name="mail" id="m44">
    <input type="radio" name="mail" id="m45">
    <input type="radio" name="mail" id="m46">
    <input type="radio" name="mail" id="m47">
    <input type="radio" name="mail" id="m48">
    <input type="radio" name="mail" id="m49">
    <input type="radio" name="mail" id="m50">
    <input type="radio" name="mail" id="m51">
    <input type="radio" name="mail" id="m52">
    <input type="radio" name="mail" id="m53">
    <input type="radio" name="mail" id="m54">
    <input type="radio" name="mail" id="m55">
    <input type="radio" name="mail" id="m56">
    <input type="radio" name="mail" id="m57">
    <input type="radio" name="mail" id="m58">
    <input type="radio" name="mail" id="m59">
    <input type="radio" name="mail" id="m60">
    <input type="radio" name="mail" id="m61">
    <input type="radio" name="mail" id="m62">
    <input type="radio" name="mail" id="m63">
    <input type="radio" name="mail" id="m64">
    <input type="radio" name="mail" id="m65">
    <input type="radio" name="mail" id="m66">
    <input type="radio" name="mail" id="m67">
    <input type="radio" name="mail" id="m68">
    <input type="radio" name="mail" id="m69">
    <input type="radio" name="mail" id="m70">
    <input type="radio" name="mail" id="m71">
    <input type="radio" name="mail" id="m72">
    <input type="radio" name="mail" id="m73">
    <input type="radio" name="mail" id="m74">
    <input type="radio" name="mail" id="m75">
    <input type="radio" name="mail" id="m76">
    <input type="radio" name="mail" id="m77">
    <input type="radio" name="mail" id="m78">
    <input type="radio" name="mail" id="m79">
    <input type="radio" name="mail" id="m80">
    <input type="radio" name="mail" id="m81">
    <input type="radio" name="mail" id="m82">
    <input type="radio" name="mail" id="m83">
    <input type="radio" name="mail" id="m84">
    <input type="radio" name="mail" id="m85">
    <input type="radio" name="mail" id="m86">
    <input type="radio" name="mail" id="m87">
    <input type="radio" name="mail" id="m88">
    <input type="radio" name="mail" id="m89">
    <input type="radio" name="mail" id="m90">
    <input type="radio" name="mail" id="m91">
    <input type="radio" name="mail" id="m92">
    <input type="radio" name="mail" id="m93">
    <input type="radio" name="mail" id="m94">
    <input type="radio" name="mail" id="m95">
    <input type="radio" name="mail" id="m96">
    <input type="radio" name="mail" id="m97">
    <input type="radio" name="mail" id="m98">
    <input type="radio" name="mail" id="m99">
    <input type="radio" name="mail" id="m100">
    <input type="radio" name="mail" id="m101">
    <input type="radio" name="mail" id="m102">
    <input type="radio" name="mail" id="m103">
    <input type="radio" name="mail" id="m104">
    <input type="radio" name="mail" id="m105">
    <input type="radio" name="mail" id="m106">
    <input type="radio" name="mail" id="m107">
    <input type="radio" name="mail" id="m108">
    <input type="radio" name="mail" id="m109">
    <input type="radio" name="mail" id="m110">
    <input type="radio" name="mail" id="m111">
    <input type="radio" name="mail" id="m112">
    <input type="radio" name="mail" id="m113">
    <input type="radio" name="mail" id="m114">
    <input type="radio" name="mail" id="m115">
    <input type="radio" name="mail" id="m116">
    <input type="radio" name="mail" id="m117">
    <input type="radio" name="mail" id="m118">
    <input type="radio" name="mail" id="m119">
    <input type="radio" name="mail" id="m120">
    <input type="radio" name="mail" id="m121">
    <input type="radio" name="mail" id="m122">
    <input type="radio" name="mail" id="m123">
    <input type="radio" name="mail" id="m124">
    <input type="radio" name="mail" id="m125">
    <input type="radio" name="mail" id="m126">
    <input type="radio" name="mail" id="m127">
    <input type="radio" name="mail" id="m128">
    <input type="radio" name="mail" id="m129">
    <input type="radio" name="mail" id="m130">
    <input type="radio" name="mail" id="m131">
    <input type="radio" name="mail" id="m132">
    <input type="radio" name="mail" id="m133">
    <input type="radio" name="mail" id="m134">
    <input type="radio" name="mail" id="m135">
    <input type="radio" name="mail" id="m136">
    <input type="radio" name="mail" id="m137">
    <input type="radio" name="mail" id="m138">
    <input type="radio" name="mail" id="m139">
    <input type="radio" name="mail" id="m140">
    <input type="radio" name="mail" id="m141">
    <input type="radio" name="mail" id="m142">
    <input type="radio" name="mail" id="m143">
    <input type="radio" name="mail" id="m144">
    <input type="radio" name="mail" id="m145">
    <input type="radio" name="mail" id="m146">
    <input type="radio" name="mail" id="m147">
    <input type="radio" name="mail" id="m148">
    <input type="radio" name="mail" id="m149">
    <input type="radio" name="mail" id="m150">
    <input type="radio" name="mail" id="m151">
    <input type="radio" name="mail" id="m152">
    <input type="radio" name="mail" id="m153">
    <input type="radio" name="mail" id="m154">
    <input type="radio" name="mail" id="m155">
    <input type="radio" name="mail" id="m156">
    <input type="radio" name="mail" id="m157">
    <input type="radio" name="mail" id="m158">
    <input type="radio" name="mail" id="m159">
    <input type="radio" name="mail" id="m160">
    <input type="radio" name="mail" id="m161">
    <input type="radio" name="mail" id="m162">
    <input type="radio" name="mail" id="m163">
    <input type="radio" name="mail" id="m164">
    <input type="radio" name="mail" id="m165">
    <input type="radio" name="mail" id="m166">
    <input type="radio" name="mail" id="m167">
    <input type="radio" name="mail" id="m168">
    <input type="radio" name="mail" id="m169">
    <input type="radio" name="mail" id="m170">
    <input type="radio" name="mail" id="m171">
    <input type="radio" name="mail" id="m172">
    <input type="radio" name="mail" id="m173">
    <input type="radio" name="mail" id="m174">
    <input type="radio" name="mail" id="m175">
    <input type="radio" name="mail" id="m176">
    <input type="radio" name="mail" id="m177">
    <input type="radio" name="mail" id="m178">
    <input type="radio" name="mail" id="m179">
    <input type="radio" name="mail" id="m180">
    <input type="radio" name="mail" id="m181">
    <input type="radio" name="mail" id="m182">
    <input type="radio" name="mail" id="m183">
    <input type="radio" name="mail" id="m184">

    <div class="categories">
        <label for="cat-all">All Mail</label>
        <label for="cat-news">News</label>
        <label for="cat-updates">Updates</label>
        <label for="cat-promotional">Promotional</label>
        <label for="cat-spam">Spam</label>
        <label for="cat-trash">Trash</label>
        <label class="sub-label" for="sub-Icy_News">Icy News</label>
        <label class="sub-label" for="sub-The_Daily_Mesa">The Daily Mesa</label>
        <label class="sub-label" for="sub-The_Daily_Spruce">The Daily Spruce</label>
        <label class="sub-label" for="sub-International_News_Network">International News Network</label>
        <label class="sub-label" for="sub-Slime_Times">Slime Times</label>
        <label class="sub-label" for="sub-Mushroom_Times">Mushroom Times</label>
        <label class="sub-label" for="sub-Cactus_News">Cactus News</label>
        <label class="sub-label" for="sub-Acorn">Acorn</label>
        <label class="sub-label" for="sub-Cherry_Bomb">Cherry Bomb</label>
        <label class="sub-label" for="sub-Mesa_Times">Mesa Times</label>
        <label class="sub-label" for="sub-Murkland_Times">Murkland Times</label>
        <label class="sub-label" for="sub-Fatui">Fatui</label>
        <label class="sub-label" for="sub-Glacial_Press">Glacial Press</label>
        <label class="sub-label" for="sub-Great_Sylven">Great Sylven</label>
        <label class="sub-label" for="sub-Bedrock_Chronicle">Bedrock Chronicle</label>
    </div>

    <div class="inbox">
        <label class="mail updates" for="m1">
            <div class="mail-title">Welcome To The OverNet [PINNED]</div>
            <div class="mail-sub">W 3.14 Team</div>
        </label>

        <label class="mail news Icy_News" for="m2">
            <div class="mail-title">Icy News 11/30/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news The_Daily_Mesa" for="m3">
            <div class="mail-title">The Daily Mesa 11/26/26</div>
            <div class="mail-sub">The Daily Mesa</div>
        </label>

        <label class="mail news Icy_News" for="m4">
            <div class="mail-title">Icy News 11/23/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m5">
            <div class="mail-title">Icy News 11/17/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m6">
            <div class="mail-title">The Daily Spruce 11/4/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Mesa" for="m7">
            <div class="mail-title">The Daily Mesa 11/2/26</div>
            <div class="mail-sub">The Daily Mesa</div>
        </label>

        <label class="mail news Icy_News" for="m8">
            <div class="mail-title">Icy News 10/29/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news The_Daily_Mesa" for="m9">
            <div class="mail-title">The Daily Mesa 10/28/26</div>
            <div class="mail-sub">The Daily Mesa</div>
        </label>

        <label class="mail news The_Daily_Mesa" for="m10">
            <div class="mail-title">The Daily Mesa 10/26/26</div>
            <div class="mail-sub">The Daily Mesa</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m11">
            <div class="mail-title">The Daily Spruce 10/22/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m12">
            <div class="mail-title">The Daily Spruce 10/20/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Icy_News" for="m13">
            <div class="mail-title">Icy News 10/19/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m14">
            <div class="mail-title">Icy News 10/12/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m15">
            <div class="mail-title">Icy News 10/5/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m16">
            <div class="mail-title">Icy News 9/28/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m17">
            <div class="mail-title">Icy News 9/21/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m18">
            <div class="mail-title">Icy News 9/14/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m19">
            <div class="mail-title">Icy News 9/9/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m20">
            <div class="mail-title">Icy News 9/8/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m21">
            <div class="mail-title">The Daily Spruce 9/4/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Icy_News" for="m22">
            <div class="mail-title">Icy News 9/4/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m23">
            <div class="mail-title">The Daily Spruce 8/27/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m24">
            <div class="mail-title">The Daily Spruce 8/25/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news International_News_Network" for="m25">
            <div class="mail-title">The International 6/24/26</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news Icy_News" for="m26">
            <div class="mail-title">Icy News 8/22/26</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Slime_Times" for="m27">
            <div class="mail-title">Slime Times 9/22/2026</div>
            <div class="mail-sub">Slime Times</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m28">
            <div class="mail-title">The Daily Spruce 8/22/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m29">
            <div class="mail-title">The Daily Spruce 8/20/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news International_News_Network" for="m30">
            <div class="mail-title">The International 8/20/26</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m31">
            <div class="mail-title">The Daily Spruce 8/19/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m32">
            <div class="mail-title">The Daily Spruce 8/17/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m33">
            <div class="mail-title">The Daily Spruce 8/16/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m34">
            <div class="mail-title">The Daily Spruce 8/15/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Slime_Times" for="m35">
            <div class="mail-title">Slime Times 8/06/2026</div>
            <div class="mail-sub">Slime Times</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m36">
            <div class="mail-title">The Daily Spruce 8/1/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail updates" for="m37">
            <div class="mail-title">The Future...</div>
            <div class="mail-sub">W 3.14 Team</div>
        </label>

        <label class="mail news Aurora_Times" for="m38">
            <div class="mail-title">Aurora Times 7/23/26</div>
            <div class="mail-sub">Aurora Times</div>
        </label>

        <label class="mail news Mushroom_Times" for="m39">
            <div class="mail-title">The loss of a nation</div>
            <div class="mail-sub">Mushroom Times</div>
        </label>

        <label class="mail news Cactus_News" for="m40">
            <div class="mail-title">Cactus News 6/20/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news" for="m41">
            <div class="mail-title">News Roundup 7-19-26</div>
            <div class="mail-sub">Squid</div>
        </label>

        <label class="mail news Cactus_News" for="m42">
            <div class="mail-title">Cactus News 6/13/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Acorn" for="m43">
            <div class="mail-title">Acorn 7/12/26</div>
            <div class="mail-sub">Acorn</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m44">
            <div class="mail-title">Cherry Bomb No. 10</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>

        <label class="mail news" for="m45">
            <div class="mail-title">Management Statement on Build Team Changes</div>
            <div class="mail-sub">Buckle</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m46">
            <div class="mail-title">The Daily Spruce 7/9/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news" for="m47">
            <div class="mail-title">News Roundup 7-8-26</div>
            <div class="mail-sub">Squid</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m48">
            <div class="mail-title">The Daily Spruce 7/7/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news" for="m49">
            <div class="mail-title">News Roundup 7-6-26</div>
            <div class="mail-sub">Squid</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m50">
            <div class="mail-title">The Daily Spruce 7/4/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m51">
            <div class="mail-title">The Daily Spruce 7/3/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m52">
            <div class="mail-title">The Daily Spruce 7/1/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail promotional ARX_Industries" for="m53">
            <div class="mail-title">Hiring and Selling in ARX Industries</div>
            <div class="mail-sub">ARX Industries</div>
        </label>

        <label class="mail news" for="m54">
            <div class="mail-title">News Roundup 6-23-26</div>
            <div class="mail-sub">Squid</div>
        </label>

        <label class="mail news Acorn" for="m55">
            <div class="mail-title">Acorn 6/22/26</div>
            <div class="mail-sub">Acorn</div>
        </label>

        <label class="mail news Mesa_Times" for="m56">
            <div class="mail-title">Mesa Times 6/22/26</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news" for="m57">
            <div class="mail-title">News Roundup</div>
            <div class="mail-sub">Squid</div>
        </label>

        <label class="mail updates" for="m58">
            <div class="mail-title">CEO Statement TLDR</div>
            <div class="mail-sub">Squid</div>
        </label>

        <label class="mail news Mesa_Times" for="m59">
            <div class="mail-title">Mesa Times 6/19/26</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail trash bedrock_chronicle" for="m60">
            <div class="mail-title">bedrock chronicle 6/18/26</div>
            <div class="mail-sub">bedrock chronicle</div>
        </label>

        <label class="mail updates" for="m61">
            <div class="mail-title">GTA 6</div>
            <div class="mail-sub">Squid</div>
        </label>

        <label class="mail news Cactus_News" for="m62">
            <div class="mail-title">Cactus News 6/18/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Murkland_Times" for="m63">
            <div class="mail-title">The Murkland Times Edition 9</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news Icy_News" for="m64">
            <div class="mail-title">Icy News 6/17/2026</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m65">
            <div class="mail-title">Cherry Bomb No. 9</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>

        <label class="mail updates" for="m66">
            <div class="mail-title">Important News Infomation</div>
            <div class="mail-sub">Squid</div>
        </label>

        <label class="mail spam Spam_Company" for="m67">
            <div class="mail-title">Canned Meat Product</div>
            <div class="mail-sub">Spam Company</div>
        </label>

        <label class="mail news Acorn" for="m68">
            <div class="mail-title">Acorn 6/15/26</div>
            <div class="mail-sub">Acorn</div>
        </label>

        <label class="mail news Acorn" for="m69">
            <div class="mail-title">Acorn 6/14/26</div>
            <div class="mail-sub">Acorn</div>
        </label>

        <label class="mail news Murkland_Times" for="m70">
            <div class="mail-title">The Murkland Times Edition 8</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news bedrock_chronicle" for="m71">
            <div class="mail-title">bedrock chronicle 6/14/26</div>
            <div class="mail-sub">bedrock chronicle</div>
        </label>

        <label class="mail news Fatui" for="m72">
            <div class="mail-title">Fatui 6/14/26</div>
            <div class="mail-sub">Fatui</div>
        </label>

        <label class="mail news International_News_Network" for="m73">
            <div class="mail-title">The International Volume 8</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news Cactus_News" for="m74">
            <div class="mail-title">Cactus News 6/13/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Mesa_Times" for="m75">
            <div class="mail-title">Mesa Times 6/12/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m76">
            <div class="mail-title">The Daily Spruce 6/12/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Murkland_Times" for="m77">
            <div class="mail-title">The Murkland Times Edition 7</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news Mesa_Times" for="m78">
            <div class="mail-title">Mesa Times 6/11/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Acorn" for="m79">
            <div class="mail-title">Acorn 6/11/26</div>
            <div class="mail-sub">Acorn</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m80">
            <div class="mail-title">The Daily Spruce 6/10/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Mesa_Times" for="m81">
            <div class="mail-title">Mesa Times 6/10/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news International_News_Network" for="m82">
            <div class="mail-title">The International Volume 7</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news Glacial_Press" for="m83">
            <div class="mail-title">Glacial Press No. 8</div>
            <div class="mail-sub">Glacial Press</div>
        </label>

        <label class="mail news Murkland_Times" for="m84">
            <div class="mail-title">The Murkland Times Edition 6</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news Great_Sylven" for="m85">
            <div class="mail-title">The Great Sylven W3</div>
            <div class="mail-sub">Great Sylven</div>
        </label>

        <label class="mail news Cactus_News" for="m86">
            <div class="mail-title">Cactus News 6/7/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m87">
            <div class="mail-title">The Bedrock Chronicle 6/7/2026</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail news Mesa_Times" for="m88">
            <div class="mail-title">Mesa Times 6/7/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m89">
            <div class="mail-title">The Daily Spruce 6/6/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail updates Lucifela" for="m90">
            <div class="mail-title">Future Plans</div>
            <div class="mail-sub">Lucifela</div>
        </label>

        <label class="mail news Mesa_Times" for="m91">
            <div class="mail-title">Mesa Times 6/5/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m92">
            <div class="mail-title">The Bedrock Chronicle 6/5/2026</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m93">
            <div class="mail-title">The Daily Spruce 6/5/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Mesa_Times" for="m94">
            <div class="mail-title">Mesa Times 6/5/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Mushroom_Times" for="m95">
            <div class="mail-title">Mushroom Times 6/4/2026</div>
            <div class="mail-sub">Mushroom Times</div>
        </label>

        <label class="mail news Mesa_Times" for="m96">
            <div class="mail-title">Mesa Times 6/4/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m97">
            <div class="mail-title">The Bedrock Chronicle 6/4/2026</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail news Mesa_Times" for="m98">
            <div class="mail-title">Mesa Times 6/3/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m99">
            <div class="mail-title">The Bedrock Chronicles 6/2/26</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail news Mesa_Times" for="m100">
            <div class="mail-title">Mesa Times 6/2/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Cactus_News" for="m101">
            <div class="mail-title">Cactus News 6/02/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Murkland_Times" for="m102">
            <div class="mail-title">The Murkland Times Edition 5</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news Cactus_News" for="m103">
            <div class="mail-title">Cactus News 6/1/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Glacial_Press" for="m104">
            <div class="mail-title">Glacial Press No. 7</div>
            <div class="mail-sub">Glacial Press</div>
        </label>

        <label class="mail news International_News_Network" for="m105">
            <div class="mail-title">The International Volume 6</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m106">
            <div class="mail-title">The Bedrock Chronicles 6/1/26</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m107">
            <div class="mail-title">The Bedrock Chronicles 5/31/26</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail updates JosBot" for="m108">
            <div class="mail-title">Who am I?</div>
            <div class="mail-sub">JosBot</div>
        </label>

        <label class="mail news Cactus_News" for="m109">
            <div class="mail-title">Cactus News 5/30/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m110">
            <div class="mail-title">The Bedrock Chronicles 5/30/26</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail news International_News_Network" for="m111">
            <div class="mail-title">The International Volume 5</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news The_Slime_Times" for="m112">
            <div class="mail-title">The Slime Times No. 7</div>
            <div class="mail-sub">The Slime Times</div>
        </label>

        <label class="mail news Cactus_News" for="m113">
            <div class="mail-title">Cactus News 5/29/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m114">
            <div class="mail-title">The Bedrock Chronicles 5/29/26</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m115">
            <div class="mail-title">The Daily Spruce 5/29/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news International_News_Network" for="m116">
            <div class="mail-title">The International Volume 4</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news Mesa_Times" for="m117">
            <div class="mail-title">Mesa Times 5/28/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m118">
            <div class="mail-title">The Daily Spruce 5/28/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m119">
            <div class="mail-title">The Bedrock Chronicles 5/28/26</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail news Great_Sylven" for="m120">
            <div class="mail-title">The Great Sylven W2</div>
            <div class="mail-sub">Great Sylven</div>
        </label>

        <label class="mail news Bedrock_Chronicle" for="m121">
            <div class="mail-title">The Bedrock Chronicles 5/26/26</div>
            <div class="mail-sub">Bedrock Chronicle</div>
        </label>

        <label class="mail promotional Iron_Co_Company_Email" for="m122">
            <div class="mail-title">Iron Co Update</div>
            <div class="mail-sub">Iron Co Company Email</div>
        </label>

        <label class="mail news International_News_Network" for="m123">
            <div class="mail-title">The International Volume 3</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news Great_Sylven" for="m124">
            <div class="mail-title">The Great Sylven W1</div>
            <div class="mail-sub">Great Sylven</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m125">
            <div class="mail-title">The Daily Spruce 5/26/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Great_Sylven" for="m126">
            <div class="mail-title">The Great Sylven W1</div>
            <div class="mail-sub">Great Sylven</div>
        </label>

        <label class="mail news Mesa_Times" for="m127">
            <div class="mail-title">Mesa Times 5/25/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Cactus_News" for="m128">
            <div class="mail-title">Cactus News 5/25/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m129">
            <div class="mail-title">The Daily Spruce 5/25/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news International_News_Network" for="m130">
            <div class="mail-title">The International Volume 2</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news International_News_Network" for="m131">
            <div class="mail-title">The International Volume 1</div>
            <div class="mail-sub">International News Network</div>
        </label>

        <label class="mail news Glacial_Press" for="m132">
            <div class="mail-title">Glacial Press No. 6</div>
            <div class="mail-sub">Glacial Press</div>
        </label>

        <label class="mail news Slime_Times" for="m133">
            <div class="mail-title">Slime Times 5/23/2026</div>
            <div class="mail-sub">Slime Times</div>
        </label>

        <label class="mail news Mesa_Times" for="m134">
            <div class="mail-title">Mesa Times 5/23/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Cactus_News" for="m135">
            <div class="mail-title">Cactus News 5/23/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m136">
            <div class="mail-title">The Daily Spruce 5/23/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m137">
            <div class="mail-title">Cherry Bomb No. 7</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>

        <label class="mail news Murkland_Times" for="m138">
            <div class="mail-title">The Murkland Times Edition 4</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news Mesa_Times" for="m139">
            <div class="mail-title">Mesa Times 5/22/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Slime_Times" for="m140">
            <div class="mail-title">Slime Times 5/22/2026</div>
            <div class="mail-sub">Slime Times</div>
        </label>

        <label class="mail news Murkland_Times" for="m141">
            <div class="mail-title">The Murkland Times Edition 3</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news Glacial_Press" for="m142">
            <div class="mail-title">Glacial Press No. 5</div>
            <div class="mail-sub">Glacial Press</div>
        </label>

        <label class="mail news Cactus_News" for="m143">
            <div class="mail-title">Cactus News 5/22/26</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m144">
            <div class="mail-title">The Daily Spruce 5/22/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Murkland_Times" for="m145">
            <div class="mail-title">The Murkland Times Edition 2</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m146">
            <div class="mail-title">Cherry Bomb No. 6</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>

        <label class="mail news Slime_Times" for="m147">
            <div class="mail-title">Slime Times 5/21/2026</div>
            <div class="mail-sub">Slime Times</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m148">
            <div class="mail-title">The Daily Spruce 5/21/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Murkland_Times" for="m149">
            <div class="mail-title">The Murkland Times Edition 1</div>
            <div class="mail-sub">Murkland Times</div>
        </label>

        <label class="mail news Cactus_News" for="m150">
            <div class="mail-title">Cactus News 5/21/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news The_Daily_Spruce" for="m151">
            <div class="mail-title">The Daily Spruce 5/20/26</div>
            <div class="mail-sub">The Daily Spruce</div>
        </label>

        <label class="mail news Mesa_Times" for="m152">
            <div class="mail-title">Mesa Times 5/20/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Slime_Times" for="m153">
            <div class="mail-title">Slime Times 5/20/2026</div>
            <div class="mail-sub">Slime Times</div>
        </label>

        <label class="mail news Cactus_News" for="m154">
            <div class="mail-title">Cactus News 5/20/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Glacial_Press" for="m155">
            <div class="mail-title">Glacial Press No. 4</div>
            <div class="mail-sub">Glacial Press</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m156">
            <div class="mail-title">Cherry Bomb No. 5</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>

        <label class="mail news Glacial_Press" for="m157">
            <div class="mail-title">Glacial Press No. 3</div>
            <div class="mail-sub">Glacial Press</div>
        </label>

        <label class="mail news Slime_Times" for="m158">
            <div class="mail-title">Slime Times 5/19/2026</div>
            <div class="mail-sub">Slime Times</div>
        </label>

        <label class="mail news Cactus_News" for="m159">
            <div class="mail-title">Cactus News 5/19/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Mesa_Times" for="m160">
            <div class="mail-title">Mesa Times 5/19/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m161">
            <div class="mail-title">Cherry Bomb No. 4</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m162">
            <div class="mail-title">Cherry Bomb No. 3</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>

        <label class="mail news Mesa_Times" for="m163">
            <div class="mail-title">Mesa Times 5/18/2026</div>
            <div class="mail-sub">Mesa Times</div>
        </label>

        <label class="mail news Icy_News" for="m164">
            <div class="mail-title">Icy News 5/18/2026</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Cactus_News" for="m165">
            <div class="mail-title">Cactus News 5/18/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Fatui" for="m166">
            <div class="mail-title">Fatui 5/18/26</div>
            <div class="mail-sub">Fatui</div>
        </label>

        <label class="mail news Glacial_Press" for="m167">
            <div class="mail-title">Glacial Press No. 2</div>
            <div class="mail-sub">Glacial Press</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m168">
            <div class="mail-title">Cherry Bomb No. 2</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>

        <label class="mail news Cactus_News" for="m169">
            <div class="mail-title">Cactus News 5/17/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Glacial_Press" for="m170">
            <div class="mail-title">Glacial Press No. 1</div>
            <div class="mail-sub">Glacial Press</div>
        </label>

        <label class="mail news Icy_News" for="m171">
            <div class="mail-title">Icy News 5/17/2026</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Cactus_News" for="m172">
            <div class="mail-title">Cactus News 5/16/2026</div>
            <div class="mail-sub">Cactus News</div>
        </label>

        <label class="mail news Fatui" for="m173">
            <div class="mail-title">Fatui 5/16/26</div>
            <div class="mail-sub">Fatui</div>
        </label>

        <label class="mail news Icy_News" for="m174">
            <div class="mail-title">Icy News 5/16/2026</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Mushroom_Times" for="m175">
            <div class="mail-title">Mushroom Times 5/15/2026</div>
            <div class="mail-sub">Mushroom Times</div>
        </label>

        <label class="mail news Icy_News" for="m176">
            <div class="mail-title">Icy News 5/15/2026</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Icy_News" for="m177">
            <div class="mail-title">Icy News 5/14/2026</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Fatui" for="m178">
            <div class="mail-title">Fatui 5/14/26</div>
            <div class="mail-sub">Fatui</div>
        </label>

        <label class="mail news Mushroom_Times" for="m179">
            <div class="mail-title">Mushroom Times 5/13/2026</div>
            <div class="mail-sub">Mushroom Times</div>
        </label>

        <label class="mail news Icy_News" for="m180">
            <div class="mail-title">Icy News 5/13/2026</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Mushroom_Times" for="m181">
            <div class="mail-title">Mushroom Times 5/12/2026</div>
            <div class="mail-sub">Mushroom Times</div>
        </label>

        <label class="mail news Icy_News" for="m182">
            <div class="mail-title">Icy News 5/12/2026</div>
            <div class="mail-sub">Icy News</div>
        </label>

        <label class="mail news Mushroom_Times" for="m183">
            <div class="mail-title">Mushroom Times 5/11/2025</div>
            <div class="mail-sub">Mushroom Times</div>
        </label>

        <label class="mail news Cherry_Bomb" for="m184">
            <div class="mail-title">Cherry Bomb No. 1</div>
            <div class="mail-sub">Cherry Bomb</div>
        </label>
    </div>

    <div class="viewer">
        <div class="viewer-panel default">
            <h2>Inbox</h2>
            <p>Select a message.</p>
        </div>

        <div class="viewer-panel m1">
            <h2>Welcome [USER]</h2>

    
        <div class="mail-content">
            Hello, and welcome to the OverNet.<br>I am Squid, I am a resident of Rakau nation and this is my personal project for the Daily Emerald SMP and it's news. This project is meant to look like Windows 95 though not a 1-1 recreation.<br><br>If you have a suggestion, find a bug, or anything else, my contact is squid6245 on discord.
        </div>

        </div>

        <div class="viewer-panel m2">
            <h2>Icy News 11/30/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/11-30-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 11/30/26 covers: Lacha returns, The wiki being vandalized, and more.
        </div>

        </div>

        <div class="viewer-panel m3">
            <h2>The Daily Mesa: Terrorists, fuck you!</h2>

    
        <div class="mail-content">
            Welcome back to the Daily Mesa! It's been a hot minute, so let's get into it<br><br><h2>What the FUCK happened?</h2><br><br>TLDR; we got bombed<br><br><h3>What should I do?</h3><br><br>We advise citizens to:<br>- Keep valuables underground 2-4 blocks<br>- Keep high-value items in a remote location<br>- Put them in a good hiding place<br><br><h3>Who bombed us????</h3><br><br>We are not sure yet; the MDF (Mesan Defence Forces) are still investigating. We suspect it is associated with Jendaw, but more information will be out soon<br><br><h3>What actions have you (the government) taken?</h3><br><br>!!! Borders are CLOSED to non-Mesans, and anyone who does not have the [Mesa] tag and who does not have EXPLICIT PERMISSION from a minister can and will be KOS !!!<br><br><h2>What's the deal with Youssif, Kraken, and Jendaw?</h2><br><br>You may have heard about a guy named Yousif (alongside his associate Kraken)<br>here is the TLDR;<br><br><h3>Who is Jendaw</h3><br><br>He is a known terrorist in other nations<br><br><h3>Who is yousif and kraken?</h3><br><br>They are TERRORISTS FROM THE MEADOWS. They were banned in Ouroboros (Old Mesa)<br><br><h3>What did he do?</h3><br><br>He intruded on the mesa 3 times, wanting to kill Jendaw (a known terrorist) who was on the mesa<br><br><h3>Why did you not let him kill Jendaw?</h3><br><br>Fatalcg allowed jendaw to be in mesa (we should not have but it was an emergency)<br><br>!! WE HAVE NEVER ALLIED WITH JENDAW !!<br><br><h3>Is the Meadows government responsible?</h3><br><br>NO, the Meadows government has nothing to do with the attacks on Mesa<br><br><h3>What actions have the Mesan gov and the Meadows Gov taken?</h3><br><br>**Meadows gov**<br>- Did a court case for Yousif (found guilty)<br>- 1 month KOS in Meadows and other nations<br>- Setting up court date for Kraken<br><br>**Mesan gov (LimitLess | Minister of Defense)**<br>- Yousif and Kraken are on KOS orders (Kill on sight)<br>- Court case being worked on<br><br><h3>What did you do for Kraken?</h3><br><br>We are working on getting justice, but are focusing on Yousif since he committed the most crimes<br><br>Thanks for read!
        </div>

        </div>

        <div class="viewer-panel m4">
            <h2>Icy News 11/23/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/11-23-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 11/23/26 covers: The forest biome being bombed, Taigan citizens passing nearby the area not long before, and more.
        </div>

        </div>

        <div class="viewer-panel m5">
            <h2>Icy News 11/16/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/11-16-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 11/16/26 covers: New Alaskan Laws, INSMP public release being pushed back to 2027 due to new map, And an increase us drunk citizens in the near future, and more.
        </div>

        </div>

        <div class="viewer-panel m6">
            <h2>The Daily Spruce 11/4/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_11-04-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_11-04-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_11-04-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_11-04-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_11-04-26_5.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            The Daily Spruce newspaper for 11/4/26 covers: New terrorist and what this means for the INSMP.
        </div>

        </div>

        <div class="viewer-panel m7">
            <h2>The Daily Mesa (TDM): Elections and candidates!</h2>

    
        <div class="mail-content">
            Warning! All statements here are subjective, and there MAY be conflicts of interest!<br><br>Welcome back to the Daily Mesa! Today we will be discussing the electoral candidates<br><br><br>There are 2 main parties<br><br><h2>Godblin / Council of Dukes</h2><br><br>This proposal is... ok ig, but here are some bad things:<br><br><h3>Bad things</h3><br><br>**NO WRITTEN CONSTITUTION/LAWS**<br><br>In the provided proposal document, there is NO constitution and no written rules for what dukes can and can't do, <br>NO WRITTEN LAWS, meaning that once you vote goblin, the dukes can do whatever they want: mass murder, tyranny, etc<br><br>**NO RIGHTS!**<br><br>Goblin has NO RIGHTS FOR HIS GOVERNMENT! <br><br>Under Godblin, legally, he can just pretend that the Geneva Convention does not exist <br>and do what the fuck he wants<br><br><h3>Official statement from Godblin</h3><br><br>"I stand for equity and equality under democracy and justice. Under my government, no man shall be left hungry or shall be ignored by the law. For it is not the job of a ruler to rule, but to serve and ever be thankful towards his subjects."<br><br><h3>Good things</h3><br><br>- Clear tax policy (20% sales tax)<br>- Clear value for raw gold (check doc for more details)<br><br>**Sources:**<br><br>tinyurl.com/mesandukes<br><br><h2>Nuclear</h2><br><br>A more complete proposal:<br><br><h3>The good</h3><br><br>- Clear rights and Constitution<br>- Right to food, water, and shelter<br>- "Innocent until proven guilty"<br>- "Right to an appeal if the trial is deemed to have been unfair"<br>- Council (county & administrative)<br>- Clear court system<br><br><h3>The bad</h3><br><br>- Possibly overly democratic (leading to slower decisions)<br>- No clear rules on amendments<br>- If the Queen and Supreme Court are corrupt, other branches may have no power<br><br>**Sources:**<br><br><a href="https://tinyurl.com/meritocratism">Meritocratism Proposal</a><br><br>- "LimitLess | Minister of Defense"<br>- "Fatalcg"<br><br><h3>Extra notes</h3><br><br>If you think that I am misrepresenting Godblin, my words are based on the attached doc (read it).<br><br>Thanks for reading! See y'all next time on TDM.<br><br>**READ ALL PROPOSALS BEFORE VOTING**
        </div>

        </div>

        <div class="viewer-panel m8">
            <h2>Icy News 10/29/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/10-26-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 10/29/26 covers: The Cantons population consensus was revealed, New Alaska and Borealis gaining the most seats, Umburg dissolving, Are bots citizens?, and more.
        </div>

        </div>

        <div class="viewer-panel m9">
            <h2>The Daily Mesa (TDM): New issue, New me</h2>

    
        <div class="mail-content">
            Hi there, everyone! Some of you may be asking what the HELL a Daily Mesa is? Well, in layman's terms, it's the local news for the Mesa!<br><br><h2>Mesa Opinion survey: what do people think of us?</h2><br><br>This issue's special event is the Mesa Opinion Survey (MOS)! <br>in the MOS, we ask other biomes what they think of the Mesa and report back to you<br><br><h3>1. Plains</h3><br><br>Dusk (the PM of plains) Said the following:<br><br>**"Thought new mesa was just snow citizens"**<br><br>we here at the Daily Mesa are not sure if this is true or not, but it is up to the readers' interpretation!<br><br><h3>2. Cherry</h3><br><br>The opinions here are... more mixed, as JenDaw01 put it:<br><br>**"I think Mesa overall are cowards, weak and all talk** <br>**But I don’t speak for Cherry; I'm just speaking from past experience" **<br><br>-# Note: this is reffering to the previous government also known as old mesa not our new one!<br><br><h3>3. Dark Forrest</h3><br><br>The opinions here are more positive Max | MA/C Diplomat says: <br><br>**"hmmm good? i like the biome, but I haven't been involved in mesa governance, but I do like the democratic ministerial system the nation follows"**<br><br><br><br><h2>Final Notes</h2><br><br>well... there was not really any news due to the fact there was nothing really major to report<br><br><h3>WE NEED YOUR NEWS!</h3><br><br>PEOPLE! we need YOU to give us news stories to report on; you can make the mesa more informed and up to date! Contact "Akis™ | pDU | Minister of mONEY" to get your news story in TDM!<br><br><br><br><h1>ADS!</h1><br>Ads are not yet open, but will be soon! contact "Akis™ | pDU | Minister of mONEY" to get yours here!
        </div>

        </div>

        <div class="viewer-panel m10">
            <h2>Plans to Build the Great Wall of Mesa are Underway</h2>

    
        <div class="mail-content">
            After a recent poll, nearly a dozen people have signed up to help collect stone and build the wall to keep our beautiful red sand untainted of the gross yellow sand.<br><br>Dual Citizens can still contact "Goonblin, Head of Infrastructure" about participating in the project.<br><br><h2>Communists Running Rampant</h2><br><br>Communist parties have started appearing and taking root in certain biomes such as Savanna. Whether they mean simple peace or totalitarian rule remains to be seen.<br><br><h2>The Weather</h2><br><br>**Aurum:** High of 113°F/50°C, with a beautiful blue sky.<br><br>**Northwestern Mesa:** High of 122°F/55°C, strong winds leading to duststorms this evening.
        </div>

        </div>

        <div class="viewer-panel m11">
            <h2>The Daily Spruce 10/22/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_10-22-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_10-22-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_10-22-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_10-22-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            The Daily Spruce newspaper for 10/22/26 covers: The creation of a terrorist index, A trial chambers beong on the Taiga, UN-016 declared unconstitutional, and much more.
        </div>

        </div>

        <div class="viewer-panel m12">
            <h2>The Daily Spruce 10/20/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_10-19-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            The Daily Spruce newspaper for 10/20/26 covers: The Taiga voted on their type of government, GoN returning, Mesa is getting ready to elect their government, and more.
        </div>

        </div>

        <div class="viewer-panel m13">
            <h2>Icy News 10/19/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/10-19-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Icy_News/10-19-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 10/19/26 covers: The Minister of Culture has left the INSMP unexpectedly and without notice, A user that goes by "Log" is running for the position Minister of Diplomacy, Another nation joins, and much more.
        </div>

        </div>

        <div class="viewer-panel m14">
            <h2>Icy News 10/12/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/10-12-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 10/12/26 covers: The Titles Act was made, The passing of Snow Chic, And most importantly, The INSMP and TDE join forces.
        </div>

        </div>

        <div class="viewer-panel m15">
            <h2>Icy News 10/5/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/10-5-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 10/5/26 covers: Bestien returns to the INSMP, Tuffs being voted to become VM, and more.
        </div>

        </div>

        <div class="viewer-panel m16">
            <h2>Icy News 9/28/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/9-28-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 9/28/26 covers: The Dry Nations allience and which nations are apart of it.
        </div>

        </div>

        <div class="viewer-panel m17">
            <h2>Icy News 9/21/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/9-21-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 9/21/26 covers: Sanva's resignation, Their ranting, along with their likely fake document against Toby.
        </div>

        </div>

        <div class="viewer-panel m18">
            <h2>Icy News 9/14/26</h2>

    
        <div class="mail-images top">
            <img data-src="images/news/Icy_News/9-14-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        <div class="mail-content">
            Icy News newspaper for 9/14/26 covers: The removal of Primal from all government positions, The reason why, and more.
        </div>

        </div>

        <div class="viewer-panel m19">
            <h2>Icy News 9/9/26</h2>

    
        <div class="mail-content">
            Icy News newspaper for 9/9/26 covers: Primal violated the Whistleblower act, New Alaska laws, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/9-9-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Icy_News/9-9-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m20">
            <h2>Icy News 9/8/26</h2>

    
        <div class="mail-content">
            Icy News newspaper for 9/8/26 covers: The Charter draft being accepted, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/9-8-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m21">
            <h2>The Daily Spruce 9/4/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 9/4/26 covers: The Great Yuri Wars has ended, An interview with Tiny New England, Elections, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_9-4-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_9-4-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_9-4-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_9-4-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_9-4-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m22">
            <h2>Icy News 9/4/26</h2>

    
        <div class="mail-content">
            Icy News newspaper for 9/4/26 covers: Their elections, The Ministy of Construction being disolved, Minister of Defense selection being postponed, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/9-4-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m23">
            <h2>The Daily Spruce 8/27/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/27/26 covers: Desert Election Results.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-27-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m24">
            <h2>The Daily Spruce 8/25/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/25/26 covers: The resignation of RWCI, NTR joining NITO, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-25-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-25-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-25-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m25">
            <h2>The International 6/24/26</h2>

    
        <div class="mail-content">
            The International newspaper for 6/24/26 covers: UN ciczen caught after a killing spree, A planned release date has been released, Working airport transportation revealed, The Green Cross dissolves, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/8_24_26_1.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/8_24_26_2.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/8_24_26_3.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m26">
            <h2>Icy News 8/22/26</h2>

    
        <div class="mail-content">
            Icy News newspaper for 8/22/26 covers: Prinal promised to stay out of the governments, Primals switch to being a lawyer, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/8-21-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m27">
            <h2>Slime Times 9-22-2026</h2>

    
        <div class="mail-content">
            The Slime Times newspaper for 9/22/2026 covers: the football news team, Royal Marriage, The INSMP Wiki, Their rehiring of reporters, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/slimetimes/slimetimes_9-22-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/slimetimes_9-22-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/slimetimes_9-22-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/slimetimes_9-22-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m28">
            <h2>The Daily Spruce 8/22/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/22/26 covers: The Mushroom Usles future, Unfair bans, IceHark resigns, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-22-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-22-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-22-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m29">
            <h2>The Daily Spruce 8/20/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/20/26 covers: The "Hide N Seek" event being announced.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-20-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m30">
            <h2>The International 8/20/26</h2>

    
        <div class="mail-content">
            The International newspaper for 8/20/26 covers: The rebirth of the Mesa Biome, An interview with Clarito, An interview with Tiny New England, Hub sneak peak, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/8_20_26_1.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/8_20_26_2.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/8_20_26_3.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m31">
            <h2>The Daily Spruce 8/19/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/19/26 covers: Mesa's rebirth, Nation bot up and running, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-19-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m32">
            <h2>The Daily Spruce 8/17/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/17/26 covers: The savanna parting ways from the INSMP and what will happen now.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-17-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m33">
            <h2>The Daily Spruce 8/16/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/16/26 covers: The stress test results.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-16-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m34">
            <h2>The Daily Spruce 8/15/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/15/26 covers: The upcoming INSMP stress test, Council meetinfs, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-15-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m35">
            <h2>Slime Times 8-06-2026</h2>

    
        <div class="mail-content">
            The Slime Times newspaper for 8/06/26 covers: The return of The Slime Times, A farewell to brick, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/slimetimes/slimetimes_8-06-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/slimetimes_8-06-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m36">
            <h2>The Daily Spruce 8/1/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 8/1/26 covers: The Desert Nation rebuilds, INSMP Demographic, Plains join NITO, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_8-1-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m37">
            <h2>It was a ride</h2>

    
        <div class="mail-content">
            Hello users of Windows 3.14, as you already know DE-SMP has officially ended, while ill try to keep the mail online i am frankly burnt out a bit. This is not to say i plan on leaving this project to die, more then likely ill keep posting mailing updates as i see them. Though i won't be going out of my way to collect more mail from other nations or make new websites for companies.<br><br>Information about the mail system:<br>Current there are 131 E-mails in the system<br>The mail used to be very hard to update as it was in the main.js, though that was later moved to mail.js<br>Images within the mail could actually be put in any location, though that was only really used in the ARX email.
        </div>

        </div>

        <div class="viewer-panel m38">
            <h2>Aurora Times 7/23/26</h2>

    
        <div class="mail-content">
            Aurora Times newspaper for 7/23/26 covers: The death of the Daily Emerald SMP and the memories of the SMP, along with the ups and downs.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Aurora Times/AT-7-23-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m39">
            <h2>List of the ones we have lost</h2>

    
        <div class="mail-content">
            The "Mooshroom Isles" government has experienced a wave of departures in the wake of the recent Daily Emerald controversy, leaving much of the nation's leadership vacant.<br><br>The Ministries of "Development", "Treasury", "Trade", and "Mining" have either lost their ministers through resignations or bans. The Minister of Agriculture is expected to be unavailable for approximately one month, while the Minister of Foreign Affairs has indicated they may also step down.<br><br>Among those to resign was "Skavvy", the Minister of Development, who announced their departure from the government.<br><br>"Saxon Dixie", the Minister of Trade, resigned after stating they had lost confidence in both the Emerald SMP and the Mooshroom Isles government. They said their attempts to pursue reforms had been repeatedly stifled, ultimately leading to their decision to leave.<br><br>"Chevy", one of the nation's ministers, also stepped down, citing what they described as The Daily Emerald staff suppressing criticism and discouraging discussion surrounding recent events.<br><br>"Terry_Two", another minister within the government, announced their resignation. Although they had been largely inactive in recent months, their departure further reduced the government's already diminished leadership.<br><br>Finally, "A_Random_Guy", the President of the Mooshroom Isles, announced they would be stepping down from the presidency, citing mental health concerns.<br><br>Including ministers who have resigned, been banned, or are otherwise unable to fulfill their duties, the number of Mooshroom Isles officials who have left or become unavailable has risen to "nine", significantly impacting the nation's government during an already turbulent period.
        </div>

        </div>

        <div class="viewer-panel m40">
            <h2><b>Statement from The Cactus News Network</b></h2>

    
        <div class="mail-content">
            The Cactus News Network has been deeply disappointed by the actions of The Daily Emerald Moderation Team. Recent events have reached a point where we can no longer continue our involvement with the server.<br><br>As a result, The Cactus News Network will officially conclude it's operations on <b>August first</b>. Until then, we will continue assisting Tiny with the transition of the Foreign Affairs department to help ensure it is left in a stable position.<br><br>This decision was not made lightly. We have grown exhausted by the constant drama and internal politics that have overshadowed the community we once enjoyed being a part of.<br><br>It has been one hell of a journey, and we are grateful for everyone who supported our work and roleplayed alongside us over the years. For now, "I guess it's time for us to go," and may the North Star guide us until we meet again.<br><br><b>Sincerely,</b><br><b>The Cactus News Network</b><br>
        </div>

        </div>

        <div class="viewer-panel m41">
            <h2>Community Report</h2>

    
        <div class="mail-content">
            Tensions within the Daily Emerald community have escalated following a wave of bans and disputes between server leadership and members calling for administrative changes.<br><br>The situation began when several prominent members, including Desert President Fox, Ram, and Tamtam, were banned alongside more than 100 others. The bans reportedly targeted members connected to a protest server, affecting staff members, community leaders, and groups such as the Desert leadership, parts of the Cherry Government, and Mushroom Isles officials.<br><br>According to server representatives, the bans were related to concerns over leaked staff information, alleged blackmail, and accusations against the administration. Staff stated that the action was meant to remove protest server members, with reviews planned for those who may have been banned incorrectly.<br><br>The dispute also caused political changes within the Mesa Biome community, which briefly became the "Phoenix SMP" before returning to the "Grand Republic of Mesa" within hours.<br><br>Community reactions remain divided, with supporters citing security concerns while critics argue the response damaged trust and violated agreements such as the Plot Armor Accords.<br><br>Following the incident, moderator Nova North stated that the mass ban was caused by a major miscommunication error and "should not have happened." Nova was promoted to Senior Moderator to help review cases and prevent similar issues in the future. Staff continue reviewing affected accounts as discussions over the situation continue.<br>
        </div>

        </div>

        <div class="viewer-panel m42">
            <h2>Cactus News 7/13/26</h2>

    
        <div class="mail-content">
            Cactus News newspaper for 7/13/26 covers: TDE CEO assassinated, transparency Policy, New head of FA, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/07-13-2026_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/07-13-2026_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/07-13-2026_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/07-13-2026_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m43">
            <h2>Acorn 7/12/26</h2>

    
        <div class="mail-content">
            Acorn newspaper for 7/12/26 covers: The new CEO of "The Daily Emerald", an the a new Acorn news Cheif.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Acorn/DailyAcorn712.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m44">
            <h2>Cherry Bomb 7/11/26</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper for 7/11/26 covers: The revival of the Cherry-Bomb news paper, Their newpaper covering both ESMP and Ouroboros SMP, Multiple criminals marked wanted, mutual defense pacts, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_10.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m45">
            <h2>Official Statement Regarding Anarchist</h2>

    
        <div class="mail-content">
            The Daily Emerald Management has released an official statement regarding the departure of former Head Builder "Anarchist".<br>TDE PR team clarified that "Anarchist" was not removed due to his building ability or personal conduct, but because of ongoing disagreements over leadership style and team management.<br>According to the statement, concerns included excessive micromanagement, poor communication with their team, and builder activity policies that management felt caused unnecessary confusion.<br>Management also noted that their approach placed unnecessary pressure on both himself and the team, leading to confusion and burnout.<br>TDE emphasized that he was welcome to remain as a builder following his removal from the Head Builder position, but "Anarchist" ultimately chose to leave the team.<br>The Daily Emerald Management reaffirmed that it reserves the right to appoint, reassign, or remove leadership roles when it believes doing so is in the best interest of both the staff and the community.
        </div>

        </div>

        <div class="viewer-panel m46">
            <h2>The Daily Spruce 7/9/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 7/9/26 covers: NITO Rebranding, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_7-9-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m47">
            <h2>Surveyors Report</h2>

    
        <div class="mail-content">
            Reports from surveyors indicate that the server's world has expanded to 18,000 x 18,000 blocks, with extensive terrain and biome renovations documented across nearly every region.<br><br>Residents of the "Garden of Notch" will find familiar sights gone, as the former Birch Forest has been rebuilt into a Meadow. Elsewhere, the "Plains Biome" has pushed it's coastline farther outward, while long-standing issues in the "Savanna Biome" have been addressed with schematic fixes and a corrected river. Travelers venturing east will discover the "Cherry Biome" has expanded with a new island, smoother mountains, and winding streams, while the "Mushroom Biome" has been rebuilt from the ground up with an additional island and the removal of Sweet Berry bushes.<br><br>Farther north, the "Snow Biome" has undergone a complete renovation, now featuring every snow biome, ice caves, ice spikes, and improved terrain. Foresters are also reporting major changes, with the "Forest Biome" becoming denser through extensive terrain improvements, renovated Birch Forests, new coves, additional islands, and a Flower Forest. The nearby "Taiga Biome" has been smoothed and had it's ferns restored, while the "Jungle Biome" has expanded with three new islands and improved rivers.<br><br>The southern regions have not been overlooked either, as the "Desert Biome" now features custom caves, corrected vegetation, and a new oasis-like region, while the "Mesa Biome" has gained a custom Eroded Badlands, canyon, caves, a renovated Madagascar, and Salt Flats. In the "Dark Oak Biome", new rivers have been carved through the landscape and the Pale Garden has received additional fixes. Even the seas have changed, with improved ocean terrain, a newly discovered trench, and underwater volcanoes now reported beneath the waves.
        </div>

        </div>

        <div class="viewer-panel m48">
            <h2>The Daily Spruce 7/7/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 7/7/26 covers: The head builder being fired, The Dark Forest leader resigns from their position, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_7-7-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m49">
            <h2>Norvaskr Resignation</h2>

    
        <div class="mail-content">
            Norvaskr of the Dark Forest nations O-5 council and chief diplomat has departed from the Daily Emerald due to him losing confidence with the DE team. This mainly happened due to the constent drama, poor leadership, the lack of transparency, and the constent delays due to developers leaving just to be replaced again. They also made a fact to mention that "The Daily Emerald" is profit first rather then community first. Their whole statement can be viewed here: <a href="https://github.com/SquidingTin/SquidingTin.github.io/raw/refs/heads/main/W314/images/custom/squid/updates/Norvaskr%20Resignation.docx">Norvaskr Resignation.docx</a>.
        </div>

        </div>

        <div class="viewer-panel m50">
            <h2>The Daily Spruce 7/4/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 7/4/26 covers: The CEO was assassinated.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_7-4-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m51">
            <h2>The Daily Spruce 7/3/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 7/3/26 covers: The nation leaders were invited to have a meeting discussing concerns and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_7-3-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m52">
            <h2>The Daily Spruce 7/1/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 7/1/26 covers: Fox resigns from the Desert Nation, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_7-1-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m53">
            <h2>Hiring and Selling in ARX Industries</h2>

    
        <div class="mail-layout side">
            <div class="mail-content">
                If you have been checking or even just taking a peek at the propaganda channel in the Daily Emerald Discord, you may have noticed us:<br><br>ARX Industries is a company focused on selling a wide range of items at reasonable prices. We currently have many members ready to supply food, gear, blocks, happy ghasts, and more!<br><br>We are also hiring people to help us expand and better serve the community.
            </div>
            <div class="mail-images right">
                <img data-src="images/custom/fenixzian10/ARX/ARX_Industries.png" style="width:100%; height:auto; object-fit:cover;">
            </div>
        </div>

        </div>

        <div class="viewer-panel m54">
            <h2>JosBot Leaving?</h2>

    
        <div class="mail-content">
            Reports indicate that JosBot is no longer working for The Daily Emerald. However, this information was mistakenly released earlier than intended, as the announcement was originally planned for the end of this week. Do note: His departure has nothing to do with TDE itself, the reasons stated for their departure are personal rather than professional. The Daily Emerald team has recognized that relying on a single developer is not sustainable in the long term and will likely move toward a development team rather than a solo developer model. It should also be noted that Jos is not attempting to leave the project without support. While information regarding a replacement is not yet available, efforts are being made to ensure a smooth transition.
        </div>

        </div>

        <div class="viewer-panel m55">
            <h2>Acorn 6/22/26</h2>

    
        <div class="mail-content">
            Acorn newspaper for 6/22/26 covers: The new map and their new ideas, The Dark Forest makes a poll on the drama, and the INF being blacklisted from publishing news stories.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Acorn/DailyAcorn622.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m56">
            <h2>Mesa Times 6/22/26</h2>

    
        <div class="mail-content">
            Mesa Times newspaper for 6/22/26 covers: The elections, TDE News, Corrupt politicans, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-22-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-22-26_02.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-22-26_03.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m57">
            <h2>News Roundup 6-21-26</h2>

    
        <div class="mail-content">
            Reports say the criminal organization called "The Overseers" has been disbanded after their leader "Sam" was banned. For those who didn't know, "The Overseers" were a group that tried to set themselves up as an all powerful world government.<br><br>In other news, it appears the leader of "The Forest of Rakau" has departed from the SMP all together. Rumors are that this came about due to the fact other nations weren't listening to any of their requests, though these claims are yet to be proven.<br><br>Finally it appears while writing this email, the new version of the SMP map was released.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/documents/2026-06-21-14-15-57-ariadne68-minecraft-overworld-day.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m58">
            <h2>TLDR of ''OFFICIAL CEO STATEMENT''</h2>

    
        <div class="mail-content">
            The Daily Emerald SMP was originally planned as a small 12 nation server to help create content, but quickly grew beyond expectations, gaining over 10,000 members in just two weeks. The project's sole developer reportedly refused requested code changes before a fallout that ultimately led to their firing.<br><br>Development was restarted shortly afterward, but the SMP's management structure is now being rebuilt from the ground up after being designed for a much smaller community. Sources say the team would rather delay the project for months than release an unfinished server. (Sources suggest a launch could happen as early as mid-June or August, though no official date has been announced.)<br><br>To help keep the community engaged while development continues, a public test server is scheduled to open on June 22.
        </div>

        </div>

        <div class="viewer-panel m59">
            <h2>Mesa Times 6/19/26</h2>

    
        <div class="mail-content">
            Mesa Times newspaper for 6/19/26 covers: The fracturing, More delays in the SMP, DOXXing lockdown, And the personal thoughts of syko, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-19-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-19-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-19-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-19-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m60">
            <h2>bedrock chronicle 6/18/26</h2>

    
        <div class="mail-content">
            bedrock chronicle newspaper for 6/18/26 covers: The new mesa deal, Mesa's president steps down from their role, and the election starts for the Mesa biome.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_6-18-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m61">
            <h2>GTA 6 Pre-Order June 25th</h2>

    
        <div class="mail-content">

        </div>

        <div class="mail-images bottom">
            <img data-src="images/custom/squid/updates/GTA6.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m62">
            <h2>Cactus News 6/18/26</h2>

    
        <div class="mail-content">
            Cactus News newspaper for 6/18/26 covers: New strict policies being affiliated discords, Lucifela's annoucment, The Ourobors SMP, an interview with PrimalBunion and UI_For_Squid, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/06-18-2026_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/06-18-2026_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/06-18-2026_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/06-18-2026_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m63">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: The market place rumors, The release of the <a href="https://thankdapro.github.io/murklandtimes/">Murkland website</a>, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E9_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Murk/E9_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Murk/E9_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m64">
            <h2>Icy News 6/17/2026</h2>

    
        <div class="mail-content">
            The Icy News newspaper for 6/17/2026 covers: Primals ban and the reason behind it.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/6-17-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m65">
            <h2>Cherry Bomb 6/16/26</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper for 6/16/26 covers: PrimalBunion, UI_For_Squid, Roselot, Lord_Unicronus, and SleepyThymeT have decided to release my own server called the <a href="https://discord.gg/965RjzXf">Ouroboros SMP</a>. This was decided due to the fact the Emerald SMP is not in a state where they can produce a product they belive the players deserve.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_9.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m66">
            <h2>Important Infomation</h2>

    
        <div class="mail-content">
            It was stated that newspapers are considered advertisements, and advertisements are not permitted to discuss banned players or groups that contain banned players. As a result, newspapers should avoid mentioning such groups or any banned individuals (for example, Lacha).<br><br>Because of this, we over at W 3.14 strongly recommend that news agencies exercise extreme caution with future publications, or temporarily suspend publishing until the situation is clarified.<br><br>That said, Lucifela has stated: "If you're a news agency and weren't explicitly barred from posting, you can exist."
        </div>

        <div class="mail-images bottom">
            <img data-src="images/custom/squid/updates/6_16_26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/custom/squid/updates/6_16_26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/custom/squid/updates/6_16_26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m67">
            <h2>Canned Meat Product</h2>

    
        <div class="mail-content">
            It is spam :)
        </div>

        <div class="mail-images bottom">
            <img data-src="images/custom/spam/spamcan/06-15-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m68">
            <h2>Acorn 6/15/26</h2>

    
        <div class="mail-content">
            Acorn newspaper for 6/15/26 covers: The World Cup results, Polical turmoil in the Jungle biome, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Acorn/DailyAcorn615pt1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Acorn/DailyAcorn615pt2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m69">
            <h2>Acorn 6/14/26</h2>

    
        <div class="mail-content">
            Acorn newspaper for 6/14/26 covers: The new peace treaty.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Acorn/DailyAcorn614.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m70">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: Porkys Funeral, Statue Market Place, and "Shrek-fil-a" and the "Murkland Times" teams up.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E8.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m71">
            <h2>bedrock chronicle 6/14/26</h2>

    
        <div class="mail-content">
            bedrock chronicle newspaper for 6/14/26 covers: The Overworld cup.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_6-14-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m72">
            <h2>Fatui 6/14/26</h2>

    
        <div class="mail-content">
            Fatui newspaper for 6/14/26 covers: Their Genshin Impact game night.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Fatui/Fatui_2026-06-14.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Fatui/Fatui_2026-06-14_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m73">
            <h2>The International 6/13/26</h2>

    
        <div class="mail-content">
            The International newspaper for 6/13/26 covers: The Vanguard terrorists, The end of the Blossomgate drama, The Family System, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/6_13_26_1.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/6_13_26_2.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/6_13_26_3.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m74">
            <h2>Cactus News 6-13-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 6/13/2026 covers: Claims from Lacha, Josbots responce to the claims, the Vanguard coup, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/6-13-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/6-13-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/6-13-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/6-13-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m75">
            <h2>Mesa Times 6-12-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 6/12/2026 covers: The INSIGHT coup, and the Vanguard.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-12-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-12-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m76">
            <h2>The Daily Spruce 6/12/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 6/12/26 covers: City colors are now set in stone, Votes for internal auditor contiune, Taiga signs the 5th peace agreement, City requirments, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-12-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-29-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-29-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m77">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: Community Mourns Porky's Death, Aby leaves the Murkland Times, Thankdapro sad
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E7.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m78">
            <h2>Mesa Times 6-11-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 6/11/2026 covers: The CEO and Founder of StarNova, The ForgottenSMP, Squid of the Swamp Nation, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-11-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-11-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-11-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-11-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-11-26_5.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-11-26_6.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m79">
            <h2>Acorn 6/11/26</h2>

    
        <div class="mail-content">
            Acorn newspaper for 6/11/26 covers: The Tumult in the UB, A a new religon in the UP
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Acorn/THE_DAILY_ACORN_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m80">
            <h2>The Daily Spruce 6/10/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 6/10/26 covers: The Taiga city map grows, Taiga players join the Overworld Cup, Bick Block Law Firm won their case, RubyRed radio broadcast, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-10-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-10-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m81">
            <h2>Mesa Times 6-10-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 6/10/2026 covers: The post Lacha made on the Emerald SMP Subreddit, and The Responce from Josbot. <i>This is an important edition and I implore you to read it in full.</i><br><br><a href="https://www.reddit.com/r/TheDailyEmerald/comments/1u1uwx5/comment/oqtzdab/">Reddit Post</a>
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-10-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_5.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_6.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_7.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_8.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_9.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_10.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-10-26_11.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m82">
            <h2>The International 6/08/26</h2>

    
        <div class="mail-content">
            The International newspaper for 6/08/26 covers: administrator interference, The trident, New Spawn City images, The 2026 Overworld Cup, and much more
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/6_08_26_1.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/6_08_26_2.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/6_08_26_3.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/6_08_26_4.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m83">
            <h2>The Glacial Press 6/8/26</h2>

    
        <div class="mail-content">
            The Glacial Press for 6/8/26 covers: The supreme courts 5 new judges.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Glacial_Press/GPnews_June_7.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m84">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: The attack from Terrorist Griefers, Swampers flag release, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E6.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m85">
            <h2>The Great Sylven 6/7/26</h2>

    
        <div class="mail-content">
            The Great Sylven newspaper for 6/7/26 covers: An increasing reports of anomalous activities.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Sylven/Great_Sylven_W3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m86">
            <h2>Cactus News 6-7-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 6/7/2026 covers: The Overworld cups annoucment, the annoucment made by President Fox of the Desert nation, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/6-7-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/6-7-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m87">
            <h2>The Bedrock Chronicle 6-7-2026</h2>

    
        <div class="mail-content">
            The Bedrock Chronicle newspaper for 6/7/2026 covers: The unification in sports, and the feelings towrads these types of events.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_6-7-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m88">
            <h2>Mesa Times 6-7-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 6/7/2026 covers: The new images of the Mesa and Desert biomes and that the diplomats will be speaking soon, along with that we have a link to the Swamp biomes Constitution.<br><br><a href="https://docs.google.com/document/d/1rMS74x-2K58fspE9P-3Dl4liCiUNFgey_rHfD6Eccdo">Swamp biomes Constitution</a>
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-7-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m89">
            <h2>The Daily Spruce 6/6/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 6/6/26 covers: DESMP delays, Overworld Cup announced, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-6-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m90">
            <h2>Future plans for the SMP</h2>

    
        <div class="mail-content">
            I'd like to set some things straight regarding the recent reaction of the future plans for this SMP:<br><br>First of all, not all of what was said has been decided upon-- this means that the details of what happens can change immensely, as we want this server to be player-run, but we also do not want players to delete their server in anger, causing a loss of weeks worth of work. We have seen and understood your concerns on why we wish to move forward with the plan to take ownership of the servers. <br><br>With over 11,000 members and counting, we want to ensure everyone has a fun and peaceful experience. We don't want anyone to be uncomfortable within their nation. We recognize that this seems like a huge overreach of power but it is something that must be done. Due to an uncountable number of reports from players regarding others in different nation servers, whether it's harassment to outright illegal articles, the abuse of moderation in order to suppress others, and more, we want the owners of the servers to transfer ownership.<br><br>What does this mean for you?<br> We do not want to take power away from the people, however we wish to ensure that the players can moderate effectively and without abuse. The installment of of Daily Emerald SMP staff members for moderation of the nations is something that is still being talked about and may not happen at all. I'd like to iterate that if this does happen, we'll prioritize moderators to be from the same biome. They will also not have full administrator access, but instead, permissions to manage the players in order to remove, warn, or mute, them for any rule broken.<br><br>As mentioned in some sources, we plan to reform the staff team to be one of high standards and versatility.
        </div>

        </div>

        <div class="viewer-panel m91">
            <h2>Mesa Times 6-5-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 6/5/2026 covers: An exclusive interview with The chief diplomat of the dark forests United Provinces and Lucifela One of the administrators for the Emerald SMP, Mushroom biome infigting, The aftermath of the plains biomes collapse, and much much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-5-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-5-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-5-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-5-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-5-26_5.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m92">
            <h2>The Bedrock Chronicle 6-5-2026</h2>

    
        <div class="mail-content">
            The Bedrock Chronicle newspaper for 6/5/2026 covers: The reveal of more of the map, and the host of the server opening soon.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_6-5-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m93">
            <h2>The Daily Spruce 6/5/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 6/5/26 covers: Mushroom government has been deleted, Citizens growing restless due to delays, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-5-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-5-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-5-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_6-29-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m94">
            <h2>Mesa Times 6-5-2026</h2>

    
        <div class="mail-content">
            Polls are now being introduced, with more development underway as groups begin using public voting to guide future decisions.<br><br>The Mooshroom Islands are currently in a state of unrest following the deletion of their Discord server. This occurred after the Discord owner, had a crash out after losing two elections, and delete their nations discord server. As a result, the Mooshroom Islands remain in a state of unrest as of now.<br><br>The Jungle biome is planning a military reformation and expansion. Lazy a cabinet member and their server owner, has resigned today. An election will be held to decide the next leader. It is currently unknown if the Council of Ministers will remain active as a group.<br><br>Mesa’s Port Duncan administration has been fully transferred to the second in command, Olaf.<br><br>Advertisements (extended to tomorrow):<br>Savanna National Vanguard<br>Global Logistics Company<br>New Piglin Cartel<br>Eternal Trade Coalition<br><br>More updates and interviews will follow tomorrow.
        </div>

        </div>

        <div class="viewer-panel m95">
            <h2>Mushroom Times 6-4-2026</h2>

    
        <div class="mail-content">
            The Mushroom Times newspaper for 6/4/2026 covers: Their Discord server being nuked, administrator abuse, Pride month, Mens Health Awarness, and so much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/MushroomTimes/6-4-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/MushroomTimes/6-4-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/MushroomTimes/6-4-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/MushroomTimes/6-4-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m96">
            <h2>Mesa Times 6-4-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 6/4/2026 covers: Progress of the maps creation, the Blossomgate Scandal caused by the Cherry Biome, Mesa's stance of the Snow biome, and loads more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-4-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-4-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-4-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-4-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m97">
            <h2>The Bedrock Chronicle 6-4-2026</h2>

    
        <div class="mail-content">
            The Bedrock Chronicle newspaper for 6/4/2026 covers: The Bedrock issue, and Lucifelas words.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_6-4-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m98">
            <h2>Mesa Times 6-3-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 6/3/2026 covers: The resizing of the map from 16k to 18k, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-3-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-3-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-3-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m99">
            <h2>The Bedrock Chronicles 6-2-26</h2>

    
        <div class="mail-content">
            The Bedrock Chronicles newspaper for 6/2/26 covers: The opening of the Bedrock Nation courts.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_6-2-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m100">
            <h2>Mesa Times 6-2-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 6/2/2026 covers: The scandal in the plains biome, the Jungle biomes in distress, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/6-2-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-2-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/6-2-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m101">
            <h2>Cactus News 6/02/26</h2>

    
        <div class="mail-content">
            Cactus News newspaper for 6/02/26 covers: Desert Celi free trade agreement, and a message from Shio
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/6-02-26_1.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m102">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: The threat of the Plains biome, Swampers family tree, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E5.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m103">
            <h2>Cactus News 6-1-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 6/1/2026 covers: The Desert nations public confrence, their addition to the wiki, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/6-1-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/6-01-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m104">
            <h2>The Glacial Press 6/01/26</h2>

    
        <div class="mail-content">
            The Glacial Press for 6/01/26 covers: A new councillor beening elected in the United North, NSO goes to war, and 2 UN Cititzens have been banished for 3 months.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Glacial_Press/GPnews7.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m105">
            <h2>The International 6/01/26</h2>

    
        <div class="mail-content">
            The International newspaper for 6/01/26 covers: Savanna and Mesa biomes join a resource pack, Rakau's first banishment was their ambassador, Reminder that "TECHNOBLADE NEVER DIES", and finally Happy pride month to all!
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/6_01_26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/6_01_26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/6_01_26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/6_01_26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m106">
            <h2>The Bedrock Chronicles 6-1-26</h2>

    
        <div class="mail-content">
            The Bedrock Chronicles newspaper for 6/1/26 covers: todays weather, as finally theres nothing news worthy.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_6-1-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m107">
            <h2>The Bedrock Chronicles 5-31-26</h2>

    
        <div class="mail-content">
            The Bedrock Chronicles newspaper for 5/31/26 covers: Notchville and Bedrock Nation agree to no conflict for the time being.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_5-31-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m108">
            <h2>Who am I?</h2>

    
        <div class="mail-content">
            Hey everyone, I'm Jos, the new lead developer and co-owner of the Emerald SMP. I'm taking over development alongside Emerald and stepping into a leadership role to help rebuild and improve the server. I’ve been playing Minecraft for about 10 years and building servers for the last 5, with experience working alongside creators like SpeedSilver, Graser, Kiingtong, and Tubbo, as well as organizations like VALORANT and various Minecraft networks.<br><br>Going forward, the server will be going through a restructuring period as I organize and rebuild systems to improve overall quality and player experience. There is no release date yet, as the focus is on creating a high-quality experience from the ground up.<br><br>I’ll be sharing updates here regularly, involving the community in ideas, and opening applications for different roles soon. My goal is to make Emerald SMP not just fun to play, but something the community helps shape. Thanks for your patience while things are being improved.
        </div>

        </div>

        <div class="viewer-panel m109">
            <h2>Cactus News 5/30/26</h2>

    
        <div class="mail-content">
            Cactus News newspaper for 5/30/26 covers: Lacha being stripped of their powers, NSO was lying about being disbanded, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-30-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/5-30-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m110">
            <h2>The Bedrock Chronicles 5-30-26</h2>

    
        <div class="mail-content">
            The Bedrock Chronicles newspaper for 5/30/26 covers: the growing instablity across the biomes and their threats on Notchville.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_5-30-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m111">
            <h2>The International 5/29/26</h2>

    
        <div class="mail-content">
            The International newspaper for 5/29/26 covers: The developer and administrator Lacha's removal, the fact NSO never disbanded, the New Worlds structure list, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/5_29_26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_29_26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_29_26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m112">
            <h2>The Slime Times 5-29-26</h2>

    
        <div class="mail-content">
            The Slime Times newspaper for 5/29/26 covers: information about the New World is opening soon, them hiring writers, their new banner, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/slimetimes/slimetimes_5-29-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/slimetimes_5-29-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/slimetimes_5-29-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m113">
            <h2>Cactus News 5/29/26</h2>

    
        <div class="mail-content">
            Cactus News newspaper for 5/29/26 covers: The NSO disbands, Desert Nations new banner, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-29-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/5-29-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/5-29-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m114">
            <h2>The Bedrock Chronicles 5-29-26</h2>

    
        <div class="mail-content">
            The Bedrock Chronicles newspaper for 5/29/26 covers: the worlds seed has changed, causing massive shifts in community opion, and server instablity.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_5-29-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m115">
            <h2>The Daily Spruce 5/29/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 5/29/26 covers: DESMP delays, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-30-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-30-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-30-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m116">
            <h2>The International 5/28/26</h2>

    
        <div class="mail-content">
            The International newspaper for 5/28/26 covers: The NSO disanding, Taigas elections, a reminder of the new world being open soon and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/5_28_26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_28_26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_28_26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_28_26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m117">
            <h2>Mesa Times 5-28-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 5/28/2026 covers: The RSI, The world opening in 2 days, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/5-28-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-28-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-28-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-28-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m118">
            <h2>The Daily Spruce 5/28/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 5/28/26 covers: 24 hours till the DESMP opens, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-28-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-28-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m119">
            <h2>The Bedrock Chronicles 5-28-26</h2>

    
        <div class="mail-content">
            The Bedrock Chronicles newspaper for 5/28/26 covers: them moving their headquarters to the Mesa biome.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_5-28-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m120">
            <h2>The Great Sylven 5/27/26</h2>

    
        <div class="mail-content">
            The Great Sylven newspaper for 5/27/26 covers: The change of the map, and the slintering of many groups.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Sylven/Great_Sylven_W2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m121">
            <h2>The Bedrock Chronicles 5-26-26</h2>

    
        <div class="mail-content">
            The Bedrock Chronicles newspaper for 5/26/26 covers: a the alliance between the Mesa biome and DLF ending.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/bedrock_chronicle/Bedrock_Chronicle_5-26-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m122">
            <h2>Iron Co Update</h2>

    
        <div class="mail-content">
            <p>New mining regulations were previously implemented, and automated extraction has been restricted in all controlled zones.</p><p>Only activities conducted within approved guidelines are recognized by official policy. Any operations outside these guidelines are not sanctioned and will not be considered part of authorized company activity.</p>
        </div>

        </div>

        <div class="viewer-panel m123">
            <h2>The International 5/26/26</h2>

    
        <div class="mail-content">
            The International newspaper for 5/26/26 covers: Rakau Security Measures, Scam PSA, The Blue Cross, Bedrock Nation leaving the DLF deal, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/5_26_26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_26_26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_26_26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m124">
            <h2>The Great Sylven Week 1</h2>

    
        <div class="mail-content">
            The Great Sylven newspaper for 5/26/26 covers: The rumbling heard near the Emerald Basin.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Sylven/Great_Sylven_W1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m125">
            <h2>The Daily Spruce 5/26/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 5/26/26 covers: NSO declares war on UPD, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-26-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-26-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-26-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m126">
            <h2>The Great Sylven Week 1</h2>

    
        <div class="mail-content">
            The Great Sylven newspaper for 5/26/26 covers: The rumbling heard near the Emerald Basin.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Sylven/Great_Sylven_W1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m127">
            <h2>Mesa Times 5-25-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 5/25/2026 covers: The possible Bedrock Nation merging with the Mesa biome.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/5-25-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-25-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m128">
            <h2>Cactus News 5/25/26</h2>

    
        <div class="mail-content">
            Cactus News newspaper for 5/25/26 covers: Discord server boosted to leve 2, The grand plan of the Fox, Non-Agression pact signed with the NSO, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-25-26_1.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/5-25-26_2.jpg" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m129">
            <h2>The Daily Spruce 5/25/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 5/25/26 covers: Taiga biome contains a Trials Chamber, Taiga Biomes elections begin, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-25-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-25-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m130">
            <h2>The International 5/25/26</h2>

    
        <div class="mail-content">
            The International newspaper edition for 5/25/26 covers: the pact signed by the Desert biome and the NSO, a PSA about lag, Cherry biomes elections, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/5_25_26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_25_26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m131">
            <h2>The International 5/24/26</h2>

    
        <div class="mail-content">
            The International newspaper edition for 5/24/26 covers: the Jungle War, Transportation Updates, Redstone Lab, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/The_International/5_24_26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/The_International/5_24_26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m132">
            <h2>The Glacial Press 5/23/26</h2>

    
        <div class="mail-content">
            The Glacial Press for 5/23/26 covers: The growing discourse in the desert.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Glacial_Press/GPnews6.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m133">
            <h2>Slime Times 5-23-2026</h2>

    
        <div class="mail-content">
            The Slime Times newspaper for 5/23/2026 covers: Ratifying their constituion happens today, An interview with Bonanza, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/slimetimes/5-23-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/5-23-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/5-23-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/5-23-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m134">
            <h2>Mesa Times 5-23-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 5/23/2026 covers: The question left in the last news letter "What is the pig cartel".
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/5-23-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-23-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-23-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-23-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-23-26_5.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-23-26_6.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-23-26_7.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m135">
            <h2>Cactus News 5/23/26</h2>

    
        <div class="mail-content">
            Cactus News newspaper for 5/23/26 covers: PR regarding the Desert Nation, Agreements met with the Green Cross, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-23-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/5-23-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m136">
            <h2>The Daily Spruce 5/23/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 5/23/26 covers: DE Live steam reveals the world,, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-23-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-23-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-23-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m137">
            <h2>Cherry Bomb No. 7</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper for 5/22/26 covers: The Green Cross.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_7.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m138">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: The message from the CEO, <a href="https://thankdapro.github.io/swampers/">Offical Swamppers</a> website, and the switch from daily to weekly.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m139">
            <h2>Mesa Times 5-22-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 5/22/2026 covers: The snow front conflict , and the pig cartel.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/5-22-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-22-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-22-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-22-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-22-26_5.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-22-26_6.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m140">
            <h2>Slime Times 5-22-2026</h2>

    
        <div class="mail-content">
            The Slime Times newspaper for 5/22/2026 covers: Ancient Discoveries, The final 3, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/slimetimes/5-22-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/5-22-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/slimetimes/5-22-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m141">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: An interview with UI for Squid, and the polling of the nations flag.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m142">
            <h2>The Glacial Press 5/22/26</h2>

    
        <div class="mail-content">
            The Glacial Press for 5/22/26 covers: Terriory disputes with the Taiga biome and the Snow biome.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Glacial_Press/GPnews05.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m143">
            <h2>Cactus News 5/22/26</h2>

    
        <div class="mail-content">
            Cactus News newspaper for 5/22/26 covers: The Desert Nations response to the growing concerns regarding the DLF, Name change, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-22-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m144">
            <h2>The Daily Spruce 5/22/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 5/22/26 covers: Map of the nations revealed, An interview with Jan, Construction of the "Olympic Boxing Ring", and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-22-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-22-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-22-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-22-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-22-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-22-26_5.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m145">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: A new face in the Cabinet, Job listings for "Shrek-fil-a" and "The Murkland Times", and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E2_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Murk/E2_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m146">
            <h2>Cherry Bomb No. 6</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper for 5/21/26 covers: The Blue Cross.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_6.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m147">
            <h2>Slime Times 5-21-2026</h2>

    
        <div class="mail-content">
            The Slime Times newspaper for 5/21/2026 covers: Doctrine being postponed, Recognised towns, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/slimetimes/5-21-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m148">
            <h2>The Daily Spruce 5/21/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 5/21/26 covers: A call to arms by the Taiga, Two new religions rise: The Skib and The Snow, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-21-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-21-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-21-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-21-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m149">
            <h2>The Murkland Times</h2>

    
        <div class="mail-content">
            The Murkland Times covers: The <a href="Server">https://discord.gg/RsQS6mdNMJ Discord</a> invasion, The rise of "Shrek-fil-a", and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Murk/E1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m150">
            <h2>Cactus News 5-21-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 5/21/2026 covers: The acronym compromise between Cherry and Cactus News Network, and the listing for new key positions being posted.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-21-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m151">
            <h2>The Daily Spruce 5/20/26</h2>

    
        <div class="mail-content">
            The Daily Spruce newspaper for 5/20/26 covers: Presiden Jan declared innocent due to forgery, Taigan news papers join under one umbrella, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-20-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-20-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-21-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/TheDailySpruce/the-daily-spruce_5-20-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m152">
            <h2>Mesa Times 5-20-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 5/20/2026 covers: The terror in the Mesa biome.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/5-20-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-20-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-20-26_3.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-20-26_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m153">
            <h2>Slime Times 5-20-2026</h2>

    
        <div class="mail-content">
            The Slime Times newspaper for 5/20/2026 covers: The landslide victor for the leader of the swamp, Burger Mans apology, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/slimetimes/5-20-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m154">
            <h2>Cactus News 5-20-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 5/20/2026 covers: The National Hud Overhual.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-20-26.jpg" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/5-20-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m155">
            <h2>The Glacial Press 5/20/26</h2>

    
        <div class="mail-content">
            The Glacial Press for 5/20/26 covers: nationless terrorists recent threats against the UN government and it's citizens.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Glacial_Press/GPnews4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m156">
            <h2>Cherry Bomb No. 5</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper for 5/19/26 covers: The alliance forged with the Taiga biome.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_5.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m157">
            <h2>The Glacial Press 5/19/26</h2>

    
        <div class="mail-content">
            The Glacial Press for 5/19/26 covers: The mysterious group only known as The Conglomerate.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Glacial_Press/GPnews3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m158">
            <h2>Slime Times 5-19-2026</h2>

    
        <div class="mail-content">
            The Slime Times newspaper for 5/19/2026 covers: The reasons to visit the swamp, their hopes for the nation, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/slimetimes/5-19-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m159">
            <h2>Cactus News 5-19-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 5/19/2026 covers: The alleged terrorist tied to the Swamp nation, The legalization of Dried Kelp, and much more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-19-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/5-20-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m160">
            <h2>Mesa Times 5-19-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 5/19/2026 covers: The growing hate towards the Snow biome.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/5-19-26_1.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Mesa_Times/5-19-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m161">
            <h2>Cherry Bomb No. 4</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper for 5/19/26 covers: the ownership transfer to The Daily Emeralds team.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_4.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m162">
            <h2>Cherry Bomb No. 3</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper for 5/18/26 covers: The upcoming elections.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m163">
            <h2>Mesa Times 5-18-2026</h2>

    
        <div class="mail-content">
            The Mesa Times newspaper for 5/18/2026 covers: Who they are.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Mesa_Times/5-18-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m164">
            <h2>Icy News 5-18-2026</h2>

    
        <div class="mail-content">
            The Icy News newspaper for 5/18/2026 covers: The Jungle biomes regime changes.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/5-18-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m165">
            <h2>Cactus News 5-18-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 5/18/2026 covers: The server delay, VP of Cactus disputing CNN claims, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-18-26.png" style="width:33%; height:auto; object-fit:cover;">
        <img data-src="images/news/Cactus_News/5-18-26_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m166">
            <h2>Fatui 5/18/26</h2>

    
        <div class="mail-content">
            Fatui newspaper for 5/18/26 covers: Their request for information of the "Congoloerate" group.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Fatui/Fatui_news_3.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m167">
            <h2>The Glacial Press 5/18/26</h2>

    
        <div class="mail-content">
            The Glacial Press for 5/18/26 covers: The trial held about the UN leaks.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Glacial_Press/GPnews2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m168">
            <h2>Cherry Bomb No. 2</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper newspaper for 5/17/26 covers: The Constitution.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m169">
            <h2>Cactus News 5-17-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 5/17/2026 covers: The close call for the Desert nation, and the mass migration thats expected.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-17-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m170">
            <h2>The Glacial Press 5/17/26</h2>

    
        <div class="mail-content">
            The Glacial Press for 5/17/26 covers: The Cherry nation blaming the UN for recent discourse.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Glacial_Press/GPnews1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m171">
            <h2>Icy News 5-17-2026</h2>

    
        <div class="mail-content">
            The Icy News newspaper for 5/17/2026 covers: Laws and Nations.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/5-17-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m172">
            <h2>Cactus News 5-16-2026</h2>

    
        <div class="mail-content">
            The Cactus News newspaper for 5/16/2026 covers: The Deset Nation name vote results, and the Larping of a user going too far.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cactus_News/5-16-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m173">
            <h2>Fatui 5/16/26</h2>

    
        <div class="mail-content">
            Fatui newspaper for 5/16/26 covers: Their job posting to join the Fatui.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Fatui/Fatui_news_2.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m174">
            <h2>Icy News 5-16-2026</h2>

    
        <div class="mail-content">
            The Icy News newspaper for 5/16/2026 covers: Variedy was found guilty.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/5-16-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m175">
            <h2>Mushroom Times 5-15-2026</h2>

    
        <div class="mail-content">
            The Mushroom Times newspaper for 5/15/2026 covers: A Mushroom leader was fired for calling a chatbot a Cl*nker, the growing frustration to the the server delays, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/MushroomTimes/5-15-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m176">
            <h2>Icy News 5-15-2026</h2>

    
        <div class="mail-content">
            The Icy News newspaper for 5/15/2026 covers: The nations laws.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/5-15-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m177">
            <h2>Icy News 5-14-2026</h2>

    
        <div class="mail-content">
            The Icy News newspaper for 5/14/2026 covers: The growth of Apercube Science.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/5-14-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m178">
            <h2>Fatui 5/14/26</h2>

    
        <div class="mail-content">
            Fatui newspaper for 5/14/26 covers: Their mnew HQ
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Fatui/Fatui_news_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m179">
            <h2>Mushroom Times 5-13-2026</h2>

    
        <div class="mail-content">
            The Mushroom Times newspaper for 5/13/2026 covers: The Minecraft News Network getting caught making racist remarks.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/MushroomTimes/5-13-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m180">
            <h2>Icy News 5-13-2026</h2>

    
        <div class="mail-content">
            The Icy News newspaper for 5/13/2026 covers: The council cutting ties with the United Biomes.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/5-13-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m181">
            <h2>Mushroom Times 5-12-2026</h2>

    
        <div class="mail-content">
            The Mushroom Times newspaper for 5/12/2026 covers: The new President and Vice President has been selected, A user caught spreading propaganda, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/MushroomTimes/5-12-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m182">
            <h2>Icy News 5-12-2026</h2>

    
        <div class="mail-content">
            The Icy News newspaper for 5/12/2026 covers: A council has been elected.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Icy_News/5-12-26.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m183">
            <h2>Mushroom Times 5-11-2025</h2>

    
        <div class="mail-content">
            The Mushroom Times newspaper for 5/11/2025 covers: The main 3 candidates for the presidentail campaign, and more.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/MushroomTimes/5-11-25.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>

        <div class="viewer-panel m184">
            <h2>Cherry Bomb No. 1</h2>

    
        <div class="mail-content">
            Cherry Bomb newspaper newspaper for 5/05/26 covers: The Cherry Schism.
        </div>

        <div class="mail-images bottom">
            <img data-src="images/news/Cherry_Bomb/Daily_Cherry-Bomb_1.png" style="width:33%; height:auto; object-fit:cover;">
        </div>

        </div>
    </div>

    </div>

    <script>
    document.querySelectorAll('input[name="mail"]').forEach(function(input) {
        input.addEventListener("change", function() {
            if (input.id === "none") return;

            const panel = document.querySelector(
                ".viewer-panel." + input.id
            );

            if (!panel) return;

            panel.querySelectorAll("img[data-src]").forEach(function(img) {
                img.src = img.dataset.src;
                img.removeAttribute("data-src");
            });
        });
    });
    </script>
</head>
<body>
</body>
</html>
`
};
