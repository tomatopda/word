
import { Word } from '../types';

// 不同学期的原始数据存储
const RAW_DATA_MAP: Record<string, string> = {
  "初一上册": `
Unit 1
greet /ɡriːt/ vt. 和（某人）打招呼（或问好）
introduce /ˌɪntrəˈdjuːs/ vt. 介绍
each other /iːtʃ ˈʌðə(r)/ pron. 互相
go by 叫作，被称为
glad /ɡlæd/ adj. 高兴
same /seɪm/ adj. 同一的，相同的
hobby /ˈhɒbi/ n. 业余爱好
grade /ɡreɪd/ n. 年级；等级
classmate /ˈklɑːsmeɪt/ n. 同班同学
friendly /ˈfrendli/ adj. 友好的
full /fʊl/ adj. （有）大量的；满的
be full of 满是…的
energy /ˈenədʒi/ n. 精力，活力
be good at 擅长…
slim /slɪm/ adj. 苗条的
polite /pəˈlaɪt/ adj. 有礼貌的
smart /smɑːt/ adj. 聪明的；智能的
ready /ˈredi/ adj. 愿意迅速做某事；准备好
be ready to do sth 愿意（或准备好）做某事
other /ˈʌðə(r)/ pron. & adj. 另外，其他
interested /ˈɪntrəstɪd/ adj. 感兴趣的
be interested in 对…感兴趣
looks /lʊks/ n. [pl.] 相貌，容貌
character /ˈkærəktə(r)/ n. 性格
both /bəʊθ/ pron. & det. 两个都
enjoy /ɪnˈdʒɔɪ/ vt. 享受…的乐趣，欣赏，喜爱
pretty /ˈprɪti/ adj. 漂亮的，标致的
shy /ʃaɪ/ adj. 腼腆的
only /ˈəʊnli/ adv. 只有，仅
stay /steɪ/ linking v. 保持，继续是
match /mætʃ/ n. 比赛
luck /lʌk/ n. 幸运，好运
good luck 祝成功，祝好运
chess /tʃes/ n. 国际象棋
Chinese chess n. 中国象棋
problem /ˈprɒbləm/ n. 数学题；难题，困难
weekend /ˌwiːkˈend/ n. 周末
at the weekend 在周末
fun /fʌn/ adj. 有趣的，使人快乐的
make friends with 与…交朋友

## Unit 2
jogging /ˈdʒɒɡɪŋ/ n. 慢跑（尤指锻炼）
painting /ˈpeɪntɪŋ/ n. 绘画；画作
paper-cutting /ˈpeɪpə kʌtɪŋ/ n. 剪纸
all kinds of 各种各样的
fit /fɪt/ adj. 健康的
around /əˈraʊnd/ prep. 围绕，环绕
change /tʃeɪndʒ/ vt. 使不同，使变换
vi. 改变，变化
life /laɪf/ n. (pl. lives) 个人生活；生命
museum /mjuˈziːəm/ n. 博物馆
thing /θɪŋ/ n. 东西；事件
fun /fʌn/ n. 开心，乐趣，好玩的事
*apart /əˈpɑːt/ adv. 分开
take … apart 拆卸，拆开（机器等）
fix /fɪks/ vt. 修理；安装
endless /ˈendləs/ adj. 无穷无尽的，不计其数的
scientist /ˈsaɪəntɪst/ n. 科学家
dream /driːm/ n. 梦想；梦
true /truː/ adj. 真正的，实质的；确实的
come true 实现，成为现实
paint /peɪnt/ vi. & vt. 用颜料画
vt. 在…上刷油漆
club /klʌb/ n. 社团，俱乐部
member /ˈmembə(r)/ n. 成员
geography /dʒiˈɒɡrəfi/ n. 地理（学）
p.m. /ˌpiː ˈem/ abbr. 下午
volleyball /ˈvɒlibɔːl/ n. 排球运动
each /iːtʃ/ det., pron. & adv. 每个，各自
once /wʌns/ adv. 一次

## Unit 3
join /dʒɔɪn/ vt. & vi. 加入
vt. 与…一道去
meeting /ˈmiːtɪŋ/ n. 集合，会面；会议
sound /saʊnd/ linking v. 听起来好像
plan /plæn/ vt. & vi. 打算；计划
*questionnaire /ˌkwestʃəˈneə(r)/ n. 调查表，问卷
role /rəʊl/ n. 角色
model /ˈmɒdl/ n. 模范，典型；模特儿
role model n. 楷模，行为榜样
design /dɪˈzaɪn/ vt. 设计
skill /skɪl/ n. 技能；技艺
artist /ˈɑːtɪst/ n. 艺术家，（尤指）画家
master /ˈmɑːstə(r)/ n. 能手；大师；师父
work /wɜːk/ n. 作品，著作
become /bɪˈkʌm/ linking v. 成为，开始变得
designer /dɪˈzaɪnə(r)/ n. 设计师
would /wʊd/ modal v. (short form ’d)
想（表示愿意、喜欢、不愿意等）
would like 愿意，想要
future /ˈfjuːtʃə(r)/ n. 未来
in the future 在未来
hope /həʊp/ vt. & vi. 希望
gym /dʒɪm/ n. (= gymnasium /dʒɪmˈneɪziəm/)
体育馆
building /ˈbɪldɪŋ/ n. 楼房，建筑物
field /fiːld/ n. 运动场
sports field n. 体育场
dining /ˈdaɪnɪŋ/ n. 吃饭
hall /hɔːl/ n. 大厅，礼堂
dining hall n. 食堂，餐厅
lab /læb/ n. (= laboratory /ləˈbɒrətri/) 实验室
part /pɑːt/ n. 部分
modern /ˈmɒdn/ adj. 现代（化）的，先进的
as well 也
bright /braɪt/ adj. 明亮的
everyone /ˈevriwʌn/ pron. (= everybody)
所有人，每人，人人
perfect /ˈpɜːfɪkt/ adj. 完美的
spend /spend/ vt. 度过，花（时间）
vt. & vi. 花（钱）
chat /tʃæt/ vi. 闲聊
exciting /ɪkˈsaɪtɪŋ/ adj. 令人激动的
take place 进行，发生
*noticeboard /ˈnəʊtɪsbɔːd/ n. 布告板，告示牌
gate /ɡeɪt/ n. 大门
news /njuːz/ n. 新闻；消息
board /bɔːd/ n. 布告牌；木板
like /laɪk/ prep. 例如；像
more /mɔː(r)/ det. & pron. 更多的，更大的
adv. 更；更多
trust /trʌst/ vt. 相信
really /ˈriːəli/ adv. 很，十分；真正地
soon /suːn/ adv. 很快，马上
teach /tiːtʃ/ vt. & vi. 教（课程），讲授
team /tiːm/ n. 队；组
*form teacher n. 班主任
show /ʃəʊ/ n. 演出；展览；节目；音乐会
grey /ɡreɪ/ adj. (AmE gray) 灰色的
n. 灰色
different /ˈdɪfrənt/ adj. 不同的
thousand /ˈθaʊzənd/ num. 一千
fact /fækt/ n. 事实
in fact 确切地说；事实上
borrow /ˈbɒrəʊ/ vt. 借
newspaper /ˈnjuːzpeɪpə(r)/ n. 报纸
magazine /ˌmæɡəˈziːn/ n. 杂志
else /els/ adv. 其他的，别的
care /keə(r)/ vi. 关心
care about 关心
event /ɪˈvent/ n. 公开活动；发生的事情
together /təˈɡeðə(r)/ adv. 在一起，共同
quite /kwaɪt/ adv. 相当；非常
large /lɑːdʒ/ adj. 大s的
special /ˈspeʃl/ adj. 特殊s的，特别的

## Unit 4
a.m. /ˌeɪ ˈem/ abbr. 上午
get up 起床
activity /ækˈtɪvəti/ n. 活动
housework /ˈhaʊswɜːk/ n. 家务劳动，家务事
homework /ˈhəʊmwɜːk/ n. 家庭作业
weekday /ˈwiːkdeɪ/ n. 周工作日
on weekdays 在工作日
usually /ˈjuːʒuəli/ adv. 通常地
jog /dʒɒɡ/ n. 慢跑
a little 一点，少量；少量的，一些
myself /maɪˈself/ pron. 我自己；亲自
enjoy oneself 玩得痛快，得到乐趣
first /fɜːst/ det., ord. num. & adv. 第一；首先
term /tɜːm/ n. 学期；期
start /stɑːt/ vi. （从…）开始
vt. & vi. 开始，着手
writer /ˈraɪtə(r)/ n. 作家
language /ˈlæŋɡwɪdʒ/ n. 语言
amazing /əˈmeɪzɪŋ/ adj. 令人大为惊奇的
biology /baɪˈɒlədʒi/ n. 生物学
living /ˈlɪvɪŋ/ adj. 活着的，活的
nature /ˈneɪtʃə(r)/ n. 大自然；天性
practise /ˈpræktɪs/ vi. & vt. (AmE practice)
训练，练习
field /fiːld/ n. 田，地；领域
trip /trɪp/ n. 旅行
field trip n. 野外考察，实地考察
leave /liːv/ vi. & vt. 离开
vt. 让…留在某处；让…处于（某
种状态等）
leave for 动身去，到…地方去
pick /pɪk/ vt. 采，摘；挑选
of course /kɔːs/ 当然
seldom /ˈseldəm/ adv. 很少
tennis /ˈtenɪs/ n. 网球运动
*roller skate /ˈrəʊlə skeɪt/ vi. 滑旱冰，溜旱冰
grow /ɡrəʊ/ vt. & vi. （使）生长，发育
tour /tʊə(r)/ n. 参观；旅行
website /ˈwebsaɪt/ n. 网站
video /ˈvɪdiəʊ/ n. 视频
outside /ˌaʊtˈsaɪd/ adv. 在（向）外面
peace /piːs/ n. 平静；和平
quiet /ˈkwaɪət/ n. 宁静，平静
teamwork /ˈtiːmwɜːk/ n. 团队合作
better /ˈbetə(r)/ adj. 更好的
tiring /ˈtɪərɪŋ/ adj. 累人的
duty /ˈdjuːti/ n. 职责，任务；责任，义务
area /ˈeəriə/ n. 区域；面积；领域
take part in 参加
through /θruː/ prep. 以，凭借；通过；穿过
group /ɡruːp/ n. 组，群，批
turn /tɜːn/ n. （依次轮到的）机会
take turns 轮流
empty /ˈempti/ vt. 倒空，腾空
bin /bɪn/ n. 垃圾桶
care /keə(r)/ n. 照顾；小心
take care of 照顾，照料
something /ˈsʌmθɪŋ/ pron. 某事，某物

## Unit 5
lifestyle /ˈlaɪfstaɪl/ n. 生活方式
cucumber /ˈkjuːkʌmbə(r)/ n. 黄瓜
lemon /ˈlemən/ n. 柠檬
watermelon /ˈwɔːtəmelən/ n. 西瓜
pepper /ˈpepə(r)/ n. 甜椒；胡椒粉
chocolate /ˈtʃɒklət/ n. 巧克力
beef /biːf/ n. 牛肉
carrot /ˈkærət/ n. 胡萝卜
pork /pɔːk/ n. 猪肉
sweet /swiːt/ n. 糖果；甜食
snack /snæk/ n. 点心，小吃
health /helθ/ n. 健康
delicious /dɪˈlɪʃəs/ adj. 美味的
important /ɪmˈpɔːtnt/ adj. 重要的
diet /ˈdaɪət/ n. 日常饮食
without /wɪˈðaʊt/ prep. 没有
pancake /ˈpænkeɪk/ n. 烙饼，薄饼
tofu /ˈtəʊfuː/ n. 豆腐
sugar /ˈʃʊɡə(r)/ n. 食糖
tooth /tuːθ/ n. (pl. teeth) 牙，齿
homebody /ˈhəʊmbɒdi/ n. 喜欢待在家里的人
mutton /ˈmʌtn/ n. 羊肉
sweet /swiːt/ adj. 甜的；可爱的
have a sweet tooth 爱吃甜食
stay /steɪ/ vi. 停留，逗留
stay up 熬夜
unhealthy /ʌnˈhelθi/ adj. 不健康的
need /niːd/ vt. 需要
enough /ɪˈnʌf/ det. & pron. 足够（的）
adv. 足够地；相当
less /les/ det. & pron. 较少的，更少的
adv. 少，较少
cheese /tʃiːz/ n. 奶酪
piece /piːs/ n. 块，片；（文艺作品等的）
一篇（首/幅…等）
bowl /bəʊl/ n. 一碗（的量）；碗
salt /sɔːlt/ n. 盐
packet /ˈpækɪt/ n. 小袋；小包装纸袋
kilo /ˈkiːləʊ/ n. (= kilogram /ˈkɪləɡræm/)
千克，公斤
*carton /ˈkɑːtn/ n. 硬纸盒，塑料盒
bottle /ˈbɒtl/ n. 一瓶（的量）；瓶子
maybe /ˈmeɪbi/ adv. 也许；大概
than /ðæn/ prep. & conj. 比
almost /ˈɔːlməʊst/ adv. 几乎
chip /tʃɪp/ n. 炸薯条；炸薯片
smartphone /ˈsmɑːtfəʊn/ n. 智能手机
*tablet /ˈtæblət/ n. 平板电脑
score /skɔː(r)/ n. 分数，成绩；比分
point /pɔɪnt/ n. 得分；要点；观点；地点
change /tʃeɪndʒ/ n. 改变，变化
meal /miːl/ n. 一餐所吃的食物；一顿饭
porridge /ˈpɒrɪdʒ/ n. 粥；麦片粥
whole /həʊl/ adj. 全部的；整个的
miss /mɪs/ vt. 错过
rest /rest/ n. 休息时间
pie /paɪ/ n. 馅饼
yogurt /ˈjəʊɡərt/ n. (= yoghurt) 酸奶
most /məʊst/ det. & pron. 大多数，几乎所有
adv. 最大，最多

## Unit 6
style /staɪl/ n. 样式；方式，作风
blouse /blaʊz/ n. 女式衬衫
jacket /ˈdʒækɪt/ n. 夹克衫
jeans /dʒiːnz/ n. 牛仔裤
scarf /skɑːf/ n. (pl. scarves, scarfs) 围巾
tie /taɪ/ n. 领带
T-shirt /ˈtiː ʃɜːt/ n. T恤衫
calm /kɑːm/ adj. 镇静的，沉着的
fashion /ˈfæʃn/ n. 时装业；流行
choose /tʃuːz/ vt. & vi. 选择
could /kʊd/ modal v. (礼貌地请求或征询
许可) 能，可以
advice /ədˈvaɪs/ n. 建议
depend /dɪˈpend/ vi. 取决于
depend on 取决于；依靠
*skin /skɪn/ n. 皮肤
such as /ˈsʌtʃ æz/ 例如；诸如…之类
purple /ˈpɜːpl/ n. 紫色
adj. 紫色的
similar /ˈsɪmələ(r)/ adj. 相似的
example /ɪɡˈzɑːmpl/ n. 例子
for example 例如
dark /dɑːk/ adj. 深色的；黑暗的
mix /mɪks/ vt. & vi. 混合
stand out 突出，显眼
match /mætʃ/ vt. & vi. 般配，相配
*suitable /ˈsuːtəbl/ adj. 合适的，适宜的
*formal /ˈfɔːml/ adj. 适合正式场合的，
庄重的；正式的
suit /suːt/ n. 套装，西服
*casual /ˈkæʒuəl/ adj. 非正式的，随便的
comfortable /ˈkʌmftəbl/ adj. 舒适的
primary /ˈpraɪməri/ adj. 初等教育的，小学
教育的
smart /smɑːt/ adj. 衣冠楚楚的，衣着讲究的
date /deɪt/ n. 日期
traditional /trəˈdɪʃənl/ adj. 传统的
popular /ˈpɒpjələ(r)/ adj. 广受欢迎的；流行的
*type /taɪp/ n. 类型，种类
design /dɪˈzaɪn/ n. 设计
festival /ˈfestɪvl/ n. 节日；节
*wedding /ˈwedɪŋ/ n. 婚礼
just /dʒʌst/ adv. 仅仅，只不过；正好
culture /ˈkʌltʃə(r)/ n. 文化
country /ˈkʌntri/ n. 国家
history /ˈhɪstri/ n. 历史
*loose /luːs/ adj. 宽松的
belt /belt/ n. 腰带，皮带
*close-fitting /ˌkləʊz ˈfɪtɪŋ/ adj. 紧身的
be made of 由…制成
silk /sɪlk/ n. 丝绸
feel /fiːl/ linking v. 摸起来
smooth /smuːð/ adj. 光滑的
soft /sɒft/ adj. 软的，柔软的
cotton /ˈkɒtn/ n. 棉织物，棉布；棉花
agree /əˈɡriː/ vi. & vt. 同意
*feature /ˈfiːtʃə(r)/ n. 特点，特色
material /məˈtɪəriəl/ n. 布料；材料，原料
*leather /ˈleðə(r)/ n. 皮革
size /saɪz/ n. 尺码；大小

## Unit 7
wise /waɪz/ adj. 明智的
*yuan /juːˈɑːn/ n. (pl. yuan) 元（中国货币单位）
*euro /ˈjʊərəʊ/ n. 欧元（欧盟中某些国家的
货币单位）
pound /paʊnd/ n. 英镑（英国货币单位）
*yen /jen/ n. (pl. yen) 日元（日本货币单位）
*rouble /ˈrʌbl/ n. 卢布（俄罗斯货币单位）
dollar /ˈdɒlə(r)/ n. 元（美国、加拿大、澳大
利亚等国的货币单位）
key /kiː/ n. 钥匙
ring /rɪŋ/ n. 环状物，圆形的东西
baseball /ˈbeɪsbɔːl/ n. 棒球运动；棒球
Russian /ˈrʌʃn/ adj. 俄罗斯（人）的，俄语的
set /set/ n. 一套，一副，一组（类似的东西）
a set of 一套，一副，一组
inside /ˌɪnˈsaɪd/ prep. 在（向）…里面
another /əˈnʌðə(r)/ pron. & det. 另一，又一
colourful /ˈkʌləfl/ adj. (AmE colorful) 五彩
缤纷的；丰富多彩的
surprise /səˈpraɪz/ n. 令人惊奇的事情（或
消息等）
player /ˈpleɪə(r)/ n. 运动员
protect /prəˈtekt/ vt. & vi. 保护，防护
mall /mɔːl/ n. 购物商场
across /əˈkrɒs/ prep. 在…对面；从…一边到
另一边；遍及
cost /kɒst/ vt. 需付费，价钱为
manage /ˈmænɪdʒ/ vt. 明智地使用
vt. & vi. 管理
budget /ˈbʌdʒɪt/ n. 预算
cover /ˈkʌvə(r)/ vt. 足以支付，够付；覆盖
education /ˌedʒuˈ开/ n. 教育
pay /peɪ/ vi. & vt. 付款
pay for 支付
flat /flæt/ n. (英) 公寓
daily /ˈdeɪli/ adj. 每日的
need /niːd/ n. 需要的事物；需要
per cent /pə ˈsent/ n. (pl. per cent)
(AmE percent) 百分之…
expensive /ɪkˈspensɪv/ adj. 昂贵的
save /set/ vt. & vi. 储蓄；节省
bank /bæŋk/ n. 银行
account /əˈkaʊnt/ n. 账户
rainy /ˈreɪni/ adj. 阴雨的
matter /ˈmætə(r)/ vi. 要紧，有重大影响
pocket /ˈpɒkɪt/ n. 口袋
pocket money n. 零花钱
notebook /ˈnəʊtbʊk/ n. 笔记本
rest /rest/ n. 剩余部分；其他
strawberry /ˈstrɔːbəri/ n. 草莓
bookshop /ˈbʊkʃɒp/ n. 书店
eraser /ɪˈreɪzə(r)/ n. (美) 橡皮
as /æz/ prep. 作为，当作
present /ˈpreznt/ n. 礼物
away /əˈweɪ/ adv. （时间或空间上）离开，
在（某距离）处；去别处
*shell /ʃel/ n. 壳；骨架
deal /diːl/ n. 交易
coin /kɔɪn/ n. 硬币
online /ˌɒnˈlaɪn/ adv. 在线上，在网上
lucky /ˈlʌki/ adj. 带来好运的；幸运的
lucky money n. 压岁钱
grandparent /ˈɡrænpeərənt/ n. （外）祖父，
（外）祖母
relative /ˈrelətɪv/ n. 亲戚
send /send/ vt. 发送
online /ˌɒnˈlaɪn/ adj. 线上的，网上的
red packet n. 红包
survey /ˈsɜːveɪ/ n. 民意调查；概述
in need 在贫困中，在困难中
as /æz/ conj. 正如，如同
beginning /bɪˈɡɪnɪŋ/ n. 开头，开端
habit /ˈhæbɪt/ n. 习惯

## Unit 8
celebrate /ˈselɪbreɪt/ vi. & vt. 庆祝
vt. 颂扬
Christmas /ˈkrɪsməs/ n. 圣诞节
remember /rɪˈmembə(r)/ vt. 纪念；记住
poet /ˈpəʊɪt/ n. 诗人
dragon /ˈdræɡən/ n. 龙
dragon boat n. 龙舟
race /reɪs/ n. 速度竞赛，赛跑
dumpling /ˈdʌmplɪŋ/ n. 汤团，饺子
rice dumpling n. 粽子
*Scottish /ˈskɒtɪʃ/ adj. 苏格兰（人）的
*haggis /ˈhæɡɪs/ n. 哈吉斯（一种苏格兰美食）
dish /dɪʃ/ n. 一道菜，菜肴
poem /ˈpəʊəm/ n. 诗，韵文
lady /ˈleɪdi/ n. 女士；淑女
gentleman /ˈdʒentlmən/ n. (pl. gentlemen)
先生；绅士
spread /spred/ vt. 使分散
vi. & vt. 传播
*doorstep /ˈdɔːstep/ n. 门阶
hang /hæŋ/ vt. & vi. 悬挂
onion /ˈʌnjən/ n. 洋葱
*Greek /ɡriːk/ adj. 希腊（人）的，希腊语的
tradition /trəˈdɪʃn/ n. 传统
symbol /ˈsɪmbl/ n. 象征；符号
midnight /ˈmɪdnaɪt/ n. 午夜
*strike /straɪk/ vt. & vi. 敲，鸣，报时；撞击
into /ˈɪntuː/ prep. 进入，到…里面
hope /həʊp/ n. 希望
in the hope of 希望
ahead /əˈhed/ adv. 在前面，向前
carry /ˈkæri/ vt. 拿，提，搬；携带
*suitcase /ˈsuːtkæs/ n. （旅行用的）手提箱
block /blɒk/ n. 街区
traveller /ˈtrævələ(r)/ n. (AmE traveler)
旅行者，游客
*wherever /weərˈevə(r)/ conj. 在任何地方
violin /ˌvaɪəˈlɪn/ n. 小提琴
lively /ˈlɪvli/ adj. 轻快的；生气勃勃的
spring roll /ˌsprɪŋ ˈrəʊl/ n. 春卷
moment /ˈmAʊmənt/ n. 某个时刻；瞬间，片刻
at the moment 现在，当时
tonight /təˈ开/ adv. 在今晚
lantern /ˈlæntən/ n. 灯笼
mountain /ˈmaʊntən/ n. 高山，山岳
climb /klaɪm/ vt. & vi. 攀登，爬
natural /ˈnætʃrəl/ adj. 自然的
*beauty /ˈbjuːti/ n. 美；美人
respect /rɪˈspekt/ n. 尊敬
elder /ˈeldə(r)/ n. 长者，长辈
double /ˈdʌbl/ adj. 双的；两倍的
forever /fərˈevə(r)/ adv. 永远
*decorate /ˈdekəreɪt/ vt. 装饰
put up 张贴，挂起
*Spring Festival couplets /ˈkʌpləts/ n. 春联
*beforehand /bɪˈfɔːhænd/ adv. 事先，预先
prepare /prɪˈpeə(r)/ vt. 预备（饭菜）
vt. & vi. 把…预备好
meaning /ˈmiːnɪŋ/ n. 意义，意思
during /ˈdjʊərɪŋ/ prep. 在…期间
last /lɑːst/ vi. 持续
till /tɪl/ prep. & conj. (= until /ənˈtɪl/)
到…时，直到…为止
heart /hɑːt/ n. 内心；心脏
`.replace(/\u200b/g, '').trim(),
  "初一下册": `
Unit 1
*cottage /'kɒtɪdʒ/ n. (尤指)村舍, 小别墅
*farmhouse /'fɑ:mhaʊs/ n. 农场住宅, 农舍
mobile /'məʊbaɪl/ adj. 可移动的
*mobile home n. 活动住房
town /taʊn/ n. 镇, 市镇
*town house n. 联排式住宅
west /west/ n. adj. & adv. 西部; 西方的; 向西
hundred /'hʌndrəd/ num. 许多, 大量; 一百
study /'stʌdi/ n. 书房
*relaxing /rɪ'læksɪŋ/ adj. 令人放松的, 轻松的
bedroom /'bedruːm/ n. 卧室
own /əʊn/ adj. & pron. 自己的, 本人的
south /saʊθ/ n. adj. & adv. 南部; 南方的; 向南
*balcony /'bælkəni/ n. 阳台
view /vjuː/ n. 风景; 看法
mile /maɪl/ n. 英里
relax /rɪ'læks/ vi. 放松, 休息
living room n. 客厅, 起居室
*ahlan /'ɑ:hlɑ:n/ 你好(阿拉伯语问候语)
village /'vɪlɪdʒ/ n. 村庄, 村镇
*carpet /'kɑːpɪt/ n. 地毯
next to prep. 紧邻, 在···近旁
yard /jɑːd/ n. 院子
hen /hen/ n. 母鸡
collect /kə'lekt/ vt. 收集, 采集
firework /'faɪəwɜːk/ n. 烟火, 烟花
*BBQ abbr. (= barbecue /'bɑːbɪkjuː/) 户外烧烤; 烤架
zero /'zɪərəʊ/ num. 零
square /skweə(r)/ adj. 平方
metre /'mi:tə(r)/ n. (AmE meter) 米
square metre n. 平方米
number /'nʌmbə(r)/ n. 号码; 数字; 数量
million /'mɪljən/ num. 一百万
calendar /'kælɪndə(r)/ n. 历法; 日历
lunar calendar n. 农历, 阴历
*seaside /'si:saɪd/ n. 海边, 海滨
east /i:st/ n. adj. & adv. 东部; 东方的; 向东
stone /stəʊn/ n. 石头; 石块
seagrass /'si:grɑ:s/ n. 海草
hold /həʊld/ vi. 承受住, 坚持住
hold up 支撑得住
wind /wɪnd/ n. 风, 气流
south-west /'saʊθ'west/ n. adj. & adv. 西南方; 西南方的; 向西南方
bamboo /ˌbæm'bu:/ n. 竹, 竹子
ground floor /'graʊnd flɔ:(r)/ n. 底层, 一楼
grassland /'grɑ:slænd/ n. 草原, 草地, 草场
north /nɔ:θ/ n. adj. & adv. 北部; 北方的; 向北
tent /tent/ n. 帐篷
wood /wʊd/ n. 木, 木头
build /bɪld/ vi. & vt. 建筑, 建造
fishing /'fɪʃɪŋ/ n. 钓鱼, 捕鱼业(或活动)
dry /draɪ/ adj. 干燥的, 干的
ride /raɪd/ vt. & vi. 骑; 驾驶; 搭乘
centre /'sentə(r)/ n. (AmE center) (市镇的) 中心区; 中心
bathroom /'bɑ:提升/ n. 浴室; (美) 卫生间
smell /smel/ vt. 闻, 嗅(气味)
sky /skaɪ/ n. 天空

Unit 2
*neighbourhood /'neɪbəhʊd/ n. (AmE neighborhood) 街区; 邻近的地方 (10)
officer /'ɒfɪsə(r)/ n. 高级职员, 官员 (10)
police officer n. 警察, 警员 (19)
station /'steɪʃn/ n. 站, 所, 局 (19)
police station n. 警察局, 派出所 (19)
restaurant /'restrɒnt/ n. 餐厅, 餐馆 (19)
neighbour /'neɪbə(r)/ n. (AmE neighbor) 邻居 (19)
lawyer /'lɔ:jə(r)/ n. 律师 (19)
law /lɔ:/ n. 法律, 法规, 规则 (19)
community /kə'mju:nəti/ n. 社区 (19)
from time to time 偶尔，不时
volunteer /ˌvɒlənˈtɪə(r)/ n. 志愿者
laptop /ˈlæptɒp/ n. 笔记本电脑
engineer /ˌendʒɪˈnɪə(r)/ n. 工程师
check /tʃek/ vt. & n. 检查，核查
*broken /ˈbrəʊkən/ adj. 出了毛病的，破损的
someone /ˈsʌmwʌn/ pron. (= somebody) 某人
repair /rɪˈpeə(r)/ vt. & n. 修理
anyone /ˈeniwʌn/ pron. (= anybody) 任何人
college /ˈkɒlɪdʒ/ n. 学院；<美>大学
*willing /ˈwɪlɪŋ/ adj. 愿意，乐意
be willing to do sth. 乐意做某事
tidy /ˈtaɪdi/ vt. & vi. 使整洁，整理
such /sʌtʃ/ det. & pron. 如此；这样的
any time /ˈeni taɪm/ adv. 在任何时候
pick up 捡起，拾起
rubbish /ˈrʌbɪʃ/ n. 垃圾，废弃物
*bench /bentʃ/ n. 长椅
if /ɪf/ conj. 如果
volunteer /ˌvɒlənˈtɪə(r)/ vi. & vt. 自愿做，义务做，无偿做
in a hurry 匆忙
anything /ˈeniθɪŋ/ pron. 任何事物
invite /ɪnˈvaɪt/ vt. 邀请
*exchange /ɪksˈtʃeɪndʒ/ n. 交流
*exchange student n. 交换生
notice /ˈnəʊtɪs/ n. 通知
information /ˌɪnfəˈmeɪʃn/ n. 信息，消息
below /bɪˈ勒/ adv. & prep. 在（或到）下面
fever /ˈfiːvə(r)/ n. 发烧；狂热
sore /sɔː(r)/ adj. （发炎）疼痛的，酸痛的
throat /trəʊt/ n. 咽喉，喉咙
trouble /ˈtʌbl/ n. 问题，困难；麻烦
machine /məˈʃiːn/ n. 机器，机械装置
washing machine n. 洗衣机
fridge /frɪdʒ/ n. (= refrigerator /rɪˈfrɪdʒəreɪtə(r)/) 冰箱
deal with 处理，应付
wonder /ˈwʌndə(r)/ vt. & vi. 琢磨，想知道
able /ˈeɪbl/ adj. 能够
post /pəʊst/ vt. 发布；邮寄
raise /reɪz/ vt. 筹募
organize /ˈɔːɡənaɪz/ vt. (= organise) 组织；安排
give away 赠送；分发

Unit 3
kilometre /kɪˈlɒmɪtə(r)/ n. (AmE kilometer) 千米
wonder /ˈwʌndə(r)/ n. 奇迹，奇观；惊奇
Olympic /əˈlɪmpɪk/ adj. 奥林匹克运动会的
object /ˈɒbdʒɪkt/ n. 物品，东西
past /pɑːst/ n. 过去
present /ˈpreznt/ n. 现在
shall /ʃəl/ modal v. (表示提出或征求意见)；将要，将会
*attract /əˈtrækt/ vt. 招引；吸引
capital /ˈkæpɪtl/ n. 首都，首府
show sb around 领某人参观
once /wʌns/ adv. 曾经
palace /ˈpæləs/ n. 宫殿
emperor /ˈempərə(r)/ n. 皇帝
ancient /ˈeɪnʃənt/ adj. 古代的
treasure /ˈtreʒə(r)/ n. 珍宝，珍品；财富
worth /wɜːθ/ adj. 值得，有价值；值…钱
be well worth 很值得
visitor /ˈvɪzɪtə(r)/ n. 游客，来访者
*raising /ˈreɪzɪŋ/ n. 升高；增加
national /ˈnæʃnəl/ adj. 国家的
flag /flæɡ/ n. 旗
square /skweə(r)/ n. 正方形；广场
side /saɪd/ n. 一侧，一边
*courtyard /ˈcourtyard/ n. 庭院，天井
taste /teɪst/ n. 体验，尝试；味道
opera /ˈopera/ n. 歌剧
local /ˈlocal/ adj. 当地的，地方的
theatre /ˈtheatre/ n. (AmE theater) 戏院，剧场
interest /ˈinterest/ n. 吸引力，趣味；兴趣
place of interest n. 名胜
form /fɔːm/ n. 类型，种类；形式
*stadium /ˈstadium/ n. 体育场，运动场
date from 追溯到，始于
*shopkeeper /ˈshopkeeper/ n. 店主
smile / smaɪl/ vi. 微笑；vt. 微笑着说；n. 微笑，笑容
sandwich /ˈsandwich/ n. 三明治
above /above/ prep. 在（或向）…上面；adv. 在（或向）上面
leaf /leaf/ n. (pl. leaves) 叶子
wave /wave/ vi. 飘动，摇晃
*roof /roof/ n. 屋顶
*cage /cage/ n. 笼子
lie /lie/ vi. 躺，平卧；位于
row /row/ vt. & vi. 划（船）
high /high/ adj. 有某高度的；高的；adv. 高
*golden /ˈgolden/ adj. 金色的；美好的
shape /shape/ n. 形状
recommend /recommend/ vt. 推荐；建议
tower /ˈtower/ n. 塔
along /along/ prep. 沿着
*sunset /ˈsunset/ n. 日落，傍晚
fantastic /fantastic/ adj. 极好的，了不起的
*fish and chips n. 炸鱼薯条
British /ˈBritish/ adj. 英国（人）的
tool /tool/ n. 工具
end /end/ n. 终止，结尾；尽头
set /set/ vi. 落（下）
everything /ˈeverything/ pron. 一切，每件事
seem /seem/ linking v. 似乎，看起来

Unit 4
folk /folk/ adj. 传统民间的，民俗的
*china /'china/ n. 瓷器
*clay /clay/ n. 黏土，陶土
teapot /'teapot/ n. 茶壶
taste /taste/ linking v. 有…味道
*woodcarving /'woodcarving/ n. 木雕，木雕品
even /'even/ adv. 甚至，即使
*carve /carve/ vt. & vi. 雕刻
*scene /scene/ n. 场面；现场；（戏剧等的）场
*craft /craft/ n. 手艺，工艺
quickly /'quick/ adv. 迅速地
scissors /'scissors/ n. [pl.] 剪刀
knife /knife/ n. (pl. knives) 刀
add /add/ vt. 补充说；添加
practice /'practice/ n. 练习，训练
landscape /ˈlandscape/ n. 景色；风景画
paper-cut /ˈpaper-cut/ n. 剪纸（作品）
express /express/ vt. 表达，表示
happiness /ˈhappiness/ n. 幸福，快乐
couple /ˈcouple/ n. 夫妇
hand /hand/ vt. 交，递，给
mean /mean/ vt. 表示…的意思；意味着
alive /alive/ adj. 活着；有活力
*warmth /warmth/ n. 温暖
still /still/ adv. 还是，仍然
mine /mine/ pron. 我的
hers /hers/ pron. 她的
yours /yours/ pron. 你的，您的，你们保持的，你们的
ours /ˈours/ pron. 我们的
theirs /theirs/ pron. 他们（她们，它们）的
his /his/ pron. 他的
postcard /ˈpostcard/ n. 明信片
*Chinese knot /knot/ n. 中国结
*figure /ˈfigure/ n. （人或动物的）雕像，塑像
*mould /mould/ n. 模具
simple /ˈsimple/ adj. 简单的；简朴的
outdoor /ˈoutdoor/ adj. 室外的，户外的
*ordinary /ˈordinary/ adj. 普通的，平常的
everyday /ˈeveryday/ adj. 日日常的，每天的
creative /creative/ adj. 有创造力的；创造性的
*craftsperson /ˈcraftsperson/ n. (pl. craftspeople) 工匠，手艺人
respect /respect/ vt. 尊敬，尊重
spirit /ˈspirit/ n. 精神
*handicraft /ˈhandicraft/ n. 手工艺品；手工艺
basic /ˈbasic/ adj. 基本部分的；初级的
cultural /ˈcultural/ adj. 文化的
value /ˈvalue/ n. 价值
*inkstick /ˈinkstick/ n. 墨（条）
among /among/ prep. 在…中，…之一
*largely /ˈlargely/ adv. 主要地，在很大程度上
painter /ˈpainter/ n. 画家
*pine /pine/ n. 松木；松树
main /main/ adj. 主要的，最重要的
itself /itself/ pron. 它本身
quality /ˈquality/ n. 品质，质量；人品，素质

Unit 5
bat /bat/ n. 蝙蝠
butterfly /ˈbutterfly/ n. 蝴蝶
ant /ant/ n. 蚂蚁
wing /wing/ n. 翅膀，翼
taste /taste/ vt. 尝，品；吃，喝
awake /awake/ adj. 醒着
up to 达到（某数量，程度等），至多有
insect /ˈinsect/ n. 昆虫
lift /lift/ vt. 举起
*times /times/ n. [pl.] 倍
weight /weight/ n. 重量
hole /hole/ n. 孔，洞
worker /ˈworker/ n. 工蜂；工人
*gram /gram/ n. 克
honey /ˈhoney/ n. 蜂蜜
*snail /snail/ n. 蜗牛
*trick /trick/ n. 把戏
stick /stick/ n. 枝条
*bite /bite/ vi. & vt. 咬
fight /fight/ n. 打架
look after 照料
*fur /fur/ n. （动物的）软毛；毛皮
*purr /purr/ vi. （猫）发出呼噜声
forget /forget/ vt. & vi. 忘记做；遗忘
lonely /ˈlonely/ adj. 孤独的
*parrot /ˈparrot/ n. 鹦鹉
sound /sound/ n. 声音
alone /alone/ adv. & adj. 独自；单独
corner /ˈcorner/ n. 角落，墙角；街角
touch /touch/ vt. 触摸，碰
goldfish /ˈgoldfish/ n. (pl. goldfish, goldfishes) 金鱼
afraid /afraid/ adj. 担心；害怕，恐惧
giraffe /giraffe/ n. 长颈鹿
*bone /bone/ n. 骨头
neck /neck/ n. 颈，脖子
snake /snake/ n. 蛇
*tip /tip/ n. 实用的提示
human /ˈhuman/ n. 人
*radar /ˈradar/ n. 雷达
allow /allow/ vt. 使可能；允许
safely /ˈsafely/ adv. 安全地
*echo /ˈecho/ n. 回声
cheer /cheer/ vt. & vi. 欢呼，加油；v. 鼓舞
cheer (sb) up （使）变得高兴，振奋起来
hard-working /ˈhard-working/ adj. 辛勤的
useful /ˈuseful/ adj. 有用的
save /save/ vt. 拯救，救助
correct /correct/ adj. 正确的
relationship /relationship/ n. 关系
care for 照料
*guinea pig /ˈguinea pig/ n. 天竺鼠
round /round/ adj. 圆形的
name /name/ vt. 命名
loud /loud/ adj. 大声的
noise /noise/ n. 声音，噪声
down /down/ adj. 沮丧，情绪低落

Unit 6
ocean /ˈocean/ n. 海洋
cover /ˈcover/ vt. 占（一片面积）；覆盖；遮盖
surface /ˈsurface/ n. 地面；表面
desert /ˈdesert/ n. 沙漠，荒漠
forest /ˈforest/ n. 森林
rock /rock/ n. 岩石
ground /ground/ n. 地面
*plain /plain/ n. 平原
flat /flat/ adj. 平坦的，平的
land /land/ n. 陆地；土地
rise /rise/ vi. 发源；上升，提高；n. 上升；增强；提高
fresh /fresh/ adj. 淡的，无盐的；新鲜的
*farming /ˈfarming/ n. 耕种，务农
powerful /ˈpowerful/ adj. 力量大的；有影响力的
flood /flood/ vi. （河水等）泛滥，淹没；n. 洪水
*destroy /destroy/ n. 破坏，摧毁
nothing /ˈnothing/ pron. 没有什么
mostly /ˈmostly/ adv. 主要地，通常
sand /sand/ n. 沙，沙子
nobody /ˈnobody/ pron. 没有人
conditions /conditions/ n. [pl.] 环境，条件
a few 有些，几个
survive /survive/ vi. 生存，存活
huge /huge/ adj. 巨大的
planet /ˈplanet/ n. 行星
produce /produce/ vt. 生产
*oxygen /ˈoxygen/ n. 氧，氧气
*breathe /breathe/ vt. & vi. 呼吸
northern /ˈnorthern/ adj. 北方的，北部的
*Arctic char /Arctic char/ n. 北极红点鲑
*campfire /ˈcampfire/ n. 篝火，营火
camp /camp/ vi. 露营
camping /ˈcamping/ n. 露营（活动）
corn /corn/ n. 谷物；（美）玉米
treat /treat/ n. 乐章，款待
*landform /ˈlandform/ n. 地貌，地形
north-west /north-west/ adj. / n. & adv. 西北方的；西北部；向西北
*unusual /unusual/ adj. 不寻常的
*sandstone /ˈsandstone/ n. 砂岩
strange /strange/ adj. 奇怪的；陌生的
form /form/ vi. & vt. （使）出现，产生
power /ˈpower/ n. 力量；电力供应
*rainforest /ˈrainforest/ n. （热带）雨林
*waterfall /ˈwaterfall/ n. 瀑布
cloud /cloud/ n. 云，云彩
*sunrise /ˈsunrise/ n. 日出
*wonderland /ˈwonderland/ n. 非常奇妙的地方；（童话中的）仙境，奇境
several / /several/ det. & pron. 几个，一些
*path /path/ n. 小路，小径
step /step/ n. 台阶，梯级；脚步声；步骤
*cable car n. 缆车
*overnight /overnight/ adv. 在晚上；一夜之间

Unit 7
*cycling /ˈcycling/ n. 骑自行车运动（或活动）
horse riding n. 骑马
skating /ˈskating/ n. 滑冰，溜冰
break /break/ n. 间断，暂停；休息
take a break 休息一会儿
balance /ˈbalance/ n. 平衡能力；平衡
might /might/ modal v. 可能
on one's own 独自；独立地
skiing /ˈskiing/ n. 滑雪（运动）
would /would/ modal v. 将会，就会
experience /experience/ n. （一次）经历；经验
set off 出发
follow /follow/ vt. 遵循；vt. & vi. 跟随
*detail /detail/ n. 具体情况；细节
countryside /countryside/ n. 农村，乡村
lost /lost/ adj. 迷路的；丢失的
none /none/ pron. 没有一个
worried /worried/ adj. 担心的，发愁的
luckily /luckily/ adv. 幸好，幸运地
cycle /cycle/ vi. 骑自行车
arrive /arrive/ vi. 到达
app /app/ n. (=application /application/) 应用软件
find out 查明，弄清（情况）
enjoyable /enjoyable/ adj. 令人愉快的
proud /proud/ adj. 自豪的
be proud of 为…感到骄傲
hiking /ˈhiking/ n. 远足，徒步旅行
noon /noon/ n. 正午，中午
later /later/ adv. 后来，随后
at first 起初
skate /skate/ n. （旱）冰鞋
little by little 缓慢地，逐渐地
picnic /ˈpicnic/ n. 野餐
because of /because of/ prep. 因为
campsite /ˈcampsite/ n. 野营地
childhood /ˈchildhood/ n. 童年，幼年
relaxed /relaxed/ adj. 放松的，冷静的
while /while/ n. 一段时间，一会儿
ever /ever/ adv. 在任何时候；曾经
focus /focus/ vi. & vt. 集中（注意力，精力等于）；vt. 聚焦（于）
mind /mind/ n. 头脑；思考能力；聪明人
roll out 展开
sleeping bag n. 袋
fall /fall/ vi. 进入（某状态）；落下，掉落；倒下
asleep /asleep/ adj. 睡着
chance /chance/ n. 机会；可能性
first-time /first-time/ adj. 首次的，第一次的
*camper /ˈcamper/ n. 露营者
medicine /ˈmedicine/ n. 药物；医学
safety /ˈsafety/ n. 安全，平安；安全处所
*birdwatching /ˈbirdwatching/ n. 观鸟
*binoculars /binoculars/ n. [pl.] 双筒望远镜
clearly /ˈclearly/ adv. 清楚地；明显地；明白地
had better 应该，最好
thirsty /ˈthirsty/ adj. 口渴的
no problem 没什么，不客气；没问题
camera /ˈcamera/ n. 照相机
narrow /ˈnarrow/ adj. 狭窄的
support /support/ vt. & n. 帮助；支持；支撑

Unit 8
*fisherman /'fisherman/ n. (pl. fishermen) 渔民，钓鱼爱好者
*adventure /adventure/ n. 历险，奇遇
partner /'partner/ n. 搭档
magic /'magic/ adj. 有魔力的；神奇的
*paintbrush /'paintbrush/ n. 画笔
poor /poor/ adj. 贫穷的
*magical /'magical/ adj. 有魔力的；奇妙的
collection /collection/ n. 作品集；收集物
*fantasy /'fantasy/ n. 奇幻小说；幻想，想象
god /god/ n. 神
character /'character/ n. 人物，角色
lend /lend/ vt. 借给，借出
pass /pass/ vi. & vt. 通过；结束；传递
pass by 经过，通过
hit /hit/ vt. & vi. 碰撞；击，打；打击
herself /herself/ pron. 她自己
low /low/ adj. 低的
*locked /locked/ adj. 锁住的
fit /fit/ vt. & vi. 适合
lock /lock/ n. 锁
notice /'notice/ vt. & vi. 注意到；vt. 留意
happen /happen/ vi. 发生，出现
*series /series/ n. (pl. series) 连续剧；（书、文章等的）系列；一系列
factory /factory/ n. 工厂，制造厂
company /company/ n. 公司
just /just/ adv. 刚才，方才
if /if/ conj. 是否
be born /born/ 出生；出现
lose /lose/ vt. 失去，丧失
publish /publish/ vt. 出出版；vt. & vi. 发表（作品）
die /die/ vi. 死，死亡；消失
guide /guide/ n. 指南；导游
set /set/ vt. 为…设置背景于；创立
real /real/ adj. 真实的，实际存在的
magic /magic/ n. 魔法；魔术；魔力
*imagined /imagined/ adj. 想象的
while /while/ conj. 在…期间，与…同时
*plot /plot/ n. 故故事情节
*fairy /fairy/ n. 小精灵；仙子
nurse /nurse/ n. 保姆；护士
happily /happily/ adv. 高兴地
finally /finally/ adv. 最终
*walking stick n. 手杖；拐棍
*peach /peach/ n. 桃，桃子
fill /fill/ vt. & vi. （使）充满，填满
give up 放弃
in the face of 面对（困难等）
task /task/ n. 任务，工作
goal /goal/ n. 目标
note /note/ n. 便条；笔记；音符
suddenly /suddenly/ adv. 突然
decide /decide/ vt. & vi. 决定
enter /enter/ vt. & vi. 进入
towards /towards/ prep. (AmE toward) 向，朝
too ... to 太…而不能
reach /reach/ vt. 够得着；抵达；实现；达到
fail /fail/ vi. & vt. 失败，未能（做到）；不及格
`.replace(/\u200b/g, '').trim(),
  "初二上册": `
Unit 1
friendship /ˈfrendʃɪp/ n. 友谊
honest /ˈɒnɪst/ adj. 诚实的,正直的
cheerful /ˈtʃɪəfl/ adj. 快乐的;乐观的
humorous /ˈhjuːmərəs/ adj. 幽默的
*caring /ˈkeərɪŋ/ adj. 关心他人的,体贴人的
truth /truːθ/ n. 事实
joke /dʒəʊk/ n. 笑话,玩笑
laugh /lɑːf/ vi. & vt. 笑,发笑
*teenager /ˈteenager/ n. 青少年
unhappy /ʌnˈhæpi/ adj. 不开心的
lie /laɪ/ vi.撒谎
person /ˈpɜːsn/ n. 人,个人
thought /θɔːt/ n. 想法,主意
*ponytail /ˈponytail/ n. 马尾辫
seat /siːt/ n. 座位
*schoolwork /ˈschoolwork/ n. 学校作业
*trustworthy /ˈtrustworthy/ adj. 值得信赖的
carefully /ˈcarefully/ adv. 仔细地;小心地
understand /ˌunderstand/ vt. & vi. 理解
bit /bit/ n. 少量
a little bit 有点儿
funny /ˈfunny/ adj. 好笑的
sense /sens/ n. 理解力;感觉
humour /ˈhumour/ n. (AmE humor) 幽默
sense of humour n. 幽默感
bored /bored/ adj. 厌倦的,烦闷的
energetic /ˌenergetic/ adj. 精力充沛的
active /ˈactive/ adj. 活跃的;积极的
encourage /ɪnˈencourage/ vt. 鼓励
believe /bɪˈbelieve/ vt. 相信
face /face/ vt. 面临;面对
secret /ˈsecret/ n. 秘密
keep secrets 保密
worse /worse/ adj. (bad 的比较级) 更差的
worst /worst/ adj. (bad 的最高级) 最差的
height /height/ n. 身高,高度
sec. /sec/ abbr. (= second) 秒
test /test/ n. 测验,考查;试验
badminton /ˈbadminton/ n. 羽毛球运动
however /haʊˈhowever/ adv. 然而
balloon /balloon/ n. 气球
scared /scared/ adj. 害怕,恐惧
fight /fight/ vt. & vi. 搏斗,打斗;为…斗争
dead /dead/ adj. 死的
attack /əˈattack/ vi. & vt. 攻击,袭击
*gone /gone/ adj. 离开了,不在
danger /ˈdanger/ n. 危险
brave /brave/ adj. 勇敢的
get along with sb 与某人和睦相处,关系良好
listener /ˈlistener/ n. 听者;听众
nod /nod/ vi. & vt. 点头
feeling /ˈfeeling/ n. 情感;感觉
once /once/ conj. 一…就,一旦
patient /ˈpatient/ adj. 有耐心的
thoughtful /ˈthoughtful/ adj. 体贴的;深思的
secret /ˈsecret/ adj. 秘密的


### Unit 2
plastic /ˈplastic/ adj. 塑料的
n. 塑料
cheap /cheap/ adj. 便宜的
environment /ɪnˈenvironment/ n. 环境
few /few/ det. & adj. 不多,很少
pron. 很少人（或事物、地方）
drama /ˈdrama/ n. 戏剧,戏,剧
foreign /ˈforeign/ adj. 外国的
as /æz/ adv. 和…一样
as ... as ... 和…一样…
French /french/ n. 法语;法国人
German /ˈgerman/ n. 德语;德国人
forward /ˈforward/ adv. 向前
look forward to 期待
go /go/ n. 尝试
have a go 尝试,试图
earthquake /ˈearthquake/ n. 地震
offer /ˈoffer/ vt. 提供
programme /ˈprogramme/ n. (AmE program) 课程;计划;节目
plenty /ˈplenty/ pron. 大量
plenty of 大量
*hands-on /ˌhands-on/ adj. 实际操作的
attention /əˈattention/ n. 注意,专心,注意力
pay attention to 注意
aware /əˈaware/ adj. 意识到,知道
be aware of 意识到
importance /ɪmˈimportance/ n. 重要性
Japanese /ˌJapanese/ adj. 日本(人)的,日语的
ourselves /aʊəˈourselves/ pron. 我们自己
develop /dɪˈdevelop/ vt. 形成;开发
vt. & vi. (使) 发展
junior /ˈjunior/ adj. 初级的;青少年的
rocket /ˈrocket/ n. 火箭
*lunchtime /ˈlunchtime/ n. 午餐时间
least /least/ det. & pron. 最少的
adv. 最少
international /ˌinternational/ adj. 国际(化)的
vacation /vəˈvacation; veɪˈvacation/ n. (美) 假期,度假
textbook /ˈtextbook/ n. 课本,教材
search /search/ vi. & vt. 搜索;查找
finish /ˈfinish/ vt. & vi. 完成,做好
American /əˈAmerican/ adj. 美国(人)的
hamburger /ˈhamburger/ n. 汉堡包
pizza /ˈpizza/ n. 比萨饼
*fried /fried/ adj. 油炸的
salad /ˈsalad/ n. 沙拉
chopstick /ˈchopstick/ n. 筷子
movie /ˈmovie/ n. (美) 电影
difference /ˈdifference/ n. 差异,不同（之处）
cookie /ˈcookie/ n. (美) 饼干
fork /fork/ n. 餐叉
spoon /spoon/ n. 勺,匙
boring /ˈboring/ adj. 没趣的,令人厌倦的
suggestion /səˈsuggestion/ n. 建议
uniform /ˈuniform/ n. 校服,制服
improve /ɪmˈimprove/ vt. & vi. 改进,改善
suggest /səˈsuggest/ vt. 建议
provide /prəˈprovide/ vt. 提供
*moreover /moreover/ adv. 此外
*yours sincerely /yours sincerely/ 谨上,谨启


### Unit 3
learner /ˈlearner/ n. 学习者
feed /feed/ vt. 为…提供食物;喂养
fish /fish/ vi. 钓鱼,捕鱼
*lifetime /ˈlifetime/ n. 一生,有生之年
journey /ˈjourney/ n. 旅程,旅行
single /ˈsingle/ adj. 单个的;单身的
against /əˈagainst/ prep. 逆,反对;紧靠
fall behind 落后
successful /səkˈsuccessful/ adj. 有成效的;成功的
*drive /drive/ n. 冲动;本能需求
guide /guide/ vt. 指导;给某人领路（或导游）
*lifelong /ˈlifelong/ adj. 终身的
inventor /ɪnˈinventor/ n. 发明家
talent /ˈtalent/ n. 天资,才能;有才能的人
century /ˈcentury/ n. 世纪;百年
set ... apart 使…突出,使…与众不同
print /print/ vt. 印刷行业
himself /hɪmˈhimself/ pron. 他自己
*bookseller /ˈbookseller/ n. 书商
in order to 为了
return /rɪˈreturn/ vt. 归还
curious /ˈcurious/ adj. 好奇的
storm /storm/ n. 暴风雨
*finding /ˈfinding/ n. 调查发现
*predict /predict/ vt. 预测
countless /ˈcountless/ adj. 数不尽的
invention /ɪnˈinvention/ n. 发明
come as no surprise 不足为奇
invent /ɪnˈinvent/ vt. 发明
for free 免费
greatness /ˈgreatness/ n. 伟大
further /ˈfurther/ adv. 更远;较远
success /səkˈsuccess/ n. 成功
Italian /ɪˈItalian/ n. 意大利语;意大利人
themselves /ðəmˈthemselves/ pron. 他们(她们,它们)自己
conversation /ˌconversation/ n. 交谈,谈话
translate /trænzˈtranslate/ vt. & vi. 翻译
page /page/ n. (书刊或纸张的) 页
badly /ˈbadly/ adv. 严重地,厉害地
yourself /jɔːˈyourself/ pron. 你自己
yourselves /jɔːˈyourselves/ pron. 你们自己
record /rɪˈrecord/ vt. & vi. 录制
vt. 记录
printer /ˈprinter/ n. 印刷工,印刷商;打印机
*slashie /ˈslashie/ n. 斜杠族,多重职业者
*dialect /ˈdialect/ n. 方言
*besides /bɪˈbesides/ prep. 除…之外（还）
possible /ˈpossible/ adj. 可能的
as ... as possible 尽可能…
sentence /ˈsentence/ n. 句子
rather /ˈrather/ than 而不是
*pronunciation /ˌpronunciation/ n. 发音
grammar /ˈgrammar/ n. 语法
text /text/ n. 文本,文章
slowly /ˈslowly/ adv. 慢速地,缓慢地
whole /whole/ n. 整个;全部
speech /speech/ n. 演讲;说话的能力
aloud /əˈaloud/ adv. 出声地;大声地
pronounce /prəˈpronounce/ vt. 发音
correctly /kəˈcorrectly/ adv. 正确地
spelling /ˈspelling/ n. 拼写
*nearby /ˈnearby/ adv. 在附近
adj. 附近的
to one’s surprise 令某人惊讶的是
repeat /rɪˈrepeat/ vt. 重复
tourist /ˈtourist/ n. 游客,观光者


### Unit 4
mooncake /ˈmooncake/ n. 月饼
shelf /shelf/ n. (pl. shelves) 架子
rose /rose/ n. 玫瑰(花)
*coloured /ˈcoloured/ paper n. 彩纸
tape /tape/ n. 胶带
vt. 用胶带粘贴
glue /glue/ n. 胶,胶水
vt. (用胶水) 黏合,粘贴
*fold /fold/ vt. 折叠
complete /kəmˈcomplete/ adj. 完成,结束;全部的
DIY n. (= do-it-yourself) 自己动手
crazy /ˈcrazy/ adj. 狂热的;迷恋的
be crazy about 热衷于
born /born/ adj. 天生的
*handyman /ˈhandyman/ n. (pl. handymen) 手巧的人
mistake /mɪˈmistake/ n. 错误
*power cut n. 断电,停电
*pipe /pipe/ n. 管道,管子
fill ... with 使…充满
unlucky /ʌnˈunlucky/ adj. 不幸的,不顺利的
instead /ɪnˈinstead/ adv. 反而
course /course/ n. 课程
mess /mes/ n. 杂乱,不整洁
in a mess 乱七八糟
lamp /læmp/ n. 灯
catch one’s eye 引起某人注意
surprised /səˈsurprised/ adj. 惊奇的,感到意外的
impossible /ɪmˈimpossible/ adj. 不可能的
paint /peɪnt/ n. 油漆;绘画颜料
can /kæn/ n. 金属容器,塑料容器
everywhere /ˈeverywhere/ adv. & pron. 到处
chalk /tʃɔːk/ n. 粉笔
mark /mɑːk/ n. 标记;分数
brush /brʌʃ/ n. 刷子;画笔
instructions /ɪnˈinstructions/ n. [pl.] 用法说明
dangerous /ˈdangerous/ adj. 危险的
usual /ˈusual/ adj. 通常的,寻常的
*tie-dye /ˈtie-dye/ vt. 扎染 (织物)
*twist /twist/ vt. 使扭曲,使弯曲
*cloth /cloth/ n. 布料,织物
tie /tie/ vt. (用线、绳等) 系,拴,绑,捆
*thread /thread/ n. 线
*dye /dye/ vt. 给…染色,染
n. 染料,染液
untie /ʌnˈuntie/ vt. 解开
method /ˈmethod/ n. 方法
product /ˈproduct/ n. 产品
not only ... but also ... 不仅…而且…
*workshop /ˈworkshop/ n. 作坊
dry /draɪ/ vi. & vt. (使) 变干; (把…) 弄干
*pattern /ˈpattern/ n. 图案;模式
*roll /roll/ n. 卷;管
reduce /rɪˈreduce/ vt. & vi. 减少
waste /waste/ n. 浪费;废料
joy /dʒɔɪ/ n. 高兴;乐趣
glove /glove/ n. 手套
finger /ˈfinger/ n. (手套的) 指部;手指
*button /ˈbutton/ n. 纽扣;按钮
*onto /ˈonto/ prep. 到…上,向…上


### Unit 5
wild /wild/ adj. 野生的
n. 野生状态,自然环境
*dolphin /ˈdolphin/ n. 海豚
eagle /ˈeagle/ n. 雕
fox /fox/ n. 狐狸
shark /shark/ n. 鲨鱼
wolf /wolf/ n. (pl. wolves) 狼
*zebra /ˈzebra/ n. (pl. zebra, zebras) 斑马
king /king/ n. 大王;国王
tiny /ˈtiny/ adj. 极小的
birth /birth/ n. 出生
*round-the-clock /ˌround-the-clock/ adj. 全天候的
weigh /weigh/ linking v. 有…重
satisfying /ˈsatisfying/ adj. 令人满意的
*giant panda /ˈgiant panda/ n. 大熊猫
in the wild 在野外
serious /ˈserious/ adj. 严重的
even if 即使;尽管
easily /ˈeasily/ adv. 很可能;容易地
sick /sick/ adj. 生病的
live on 以吃…为生
mainly /ˈmainly/ adv. 主要地
result /rɪˈresult/ n. 结果,后果
as a result 因此
government /ˈgovernment/ n. 政府
action /ˈaction/ n. 行动
take action 采取行动
*nature reserve /ˈnature reserve/ n. 自然保护区
thanks to 多亏,由于
effort /ˈeffort/ n. 努力
increase /ɪnˈincrease/ vi. & vt. 增加
protection /prəˈprotection/ n. 保护
*growth /growth/ n. 生长,发育,成长
fat /fat/ adj. 胖的
manage /ˈmanage/ vt. & vi. 完成 (困难的事)
whale /whale/ n. 鲸
hunt /hunt/ vt. & vi. 猎杀
meaningful /ˈmeaningful/ adj. 重要的
in danger 处于危险中
reason /ˈreason/ n. 理由,原因
accept /əkˈaccept/ vt. & vi. 收受,接受
*polar bear /ˈpolar bear/ n. 北极熊
*meat eater /ˈmeat eater/ n. 肉食动物 (或人)
*melt /melt/ vi. & vt. (使) 融化
drop /drop/ vi. & vt. (使) 降低;扔下;掉下
*blue whale /blue whale/ n. 蓝鲸
risk /risk/ n. 危险,风险
at risk 有危险
Indian /ˈIndian/ adj. 印度 (人) 的
*rhino /ˈrhino/ n. 犀牛
*horn /horn/ n. 角
disaster /disaster/ n. 灾害
pollution /pəˈpollution/ n. 污染
certain /ˈcertain/ adj. 某种,某些
illness /ˈillness/ n. 疾病,病


### Unit 6
foggy /ˈfoggy/ adj. 有雾的,雾茫茫的
snowy /ˈsnowy/ adj. 下雪多的;被雪覆盖的
*pleasant /ˈpleasant/ adj. 令人愉快的
*yeah /yeah/ excl. (口) 是s的
hide /hide/ vi. & vt. 躲避
vt. 藏
shower /ˈshower/ n. 阵雨
*memory /ˈmemory/ n. 回忆
*stream /stream/ n. 小河,溪
*shade /shade/ n. (树) 荫
lazy /ˈlazy/ adj. 慵懒的;懒惰的
pool /pool/ n. 水塘,池溏
*pile /pile/ n. 堆
upon /əˈupon/ prep. 在…上
*harvest /ˈharvest/ vt. & vi. 收割 (庄稼)
*crop /crop/ n. 庄稼,作物
as /æz/ conj. 当…时;随着;因为
temperature /ˈtemperature/ n. 温度
sofa /ˈsofa/ n. 长沙发
*snowman /ˈsnowman/ n. (pl. snowmen) 雪人
blow /blow/ vi. & vt. 吹,刮;吹(气)
shine /shine/ vi. 发光,照耀
smell /smell/ linking v. 有 (或发出) …气味
heat /heat/ n. 热;热量
sudden /ˈsudden/ adj. 突然的
*snowball /ˈsnowball/ n. 雪球
fog /fog/ n. 雾
divide /dɪˈdivide/ vt. & vi. (使) 分开,分成
divide ... into ... 把…分成…
end /end/ vi. & vt. 结束,终止
*beyond /bɪˈbeyond/ prep. 超出,除…之外
connect /kəˈconnect/ vt. 把…联系起来
vt. & vi. (使) 连接
be connected with 与…有联系
positive /ˈpositive/ adj. 正面的;积极的;肯定的
effect /ɪˈeffect/ n. 影响,结果;效果
average /ˈaverage/ adj. 平均的
wet /wet/ adj. 湿的,潮的
*daylight /ˈdaylight/ n. 日光
degree /degree/ n. 度,度数
on average 平均
*sunshine /ˈsunshine/ n. 阳光
start /start/ n. 开头,开端
*snowstorm /ˈsnowstorm/ n. 雪暴,暴风雪
awful /ˈawful/ adj. 糟糕的,极讨厌的
order /ˈorder/ vt. & vi. 订购
take care 保重
frozen /ˈfrozen/ adj. 结冰的;冷冻的
thick /thick/ adj. 厚的;浓的
deep /deep/ adj. 厚的,深的
throw /throw/ vt. & vi. 扔
*sculpture /ˈsculpture/ n. 雕像,雕塑品


### Unit 7
*coral /ˈcoral/ n. 珊瑚
*reef /reef/ n. 礁
penguin /ˈpenguin/ n. 企鹅
*ecosystem /ˈecosystem/ n. 生态系统
climate /ˈclimate/ n. 气候
set up 建立
*balanced /ˈbalanced/ adj. 保持平衡的
knowledge /ˈknowledge/ n. 知识
*wastewater /ˈwastewater/ n. 废水
*environment-friendly /environment-friendly/ adj. 环保的,不损害环境的
sir /sir/ n. 先生
madam /ˈmadam/ n. 女士
kill /kill/ vt. & vi. 杀死
solve /solve/ vt. 解决;解答
*environmental /environmental/ adj. 环境的
*wetland /ˈwetland/ n. 湿地
include /ɪnˈinclude/ vt. 包括
*non-living /non-living/ adj. 非生物的
*pond /pond/ n. 池塘
around /around/ adv. 大约
hold /hold/ vt. 容纳;拿着;举行
return /rɪˈreturn/ vi. 返回,回去,回来
*get rid /rid/ of 清除;摆脱
*prevent /prevent/ vt. 防止,阻止
store /store/ vt. 贮存
*sponge /sponge/ n. 海绵块
act /act/ vi. 起作用;行动
vi. & vt. 扮演
*kidney /ˈkidney/ n. 肾脏
nearly /ˈnearly/ adv. 几乎,差不多,将近
*carbon dioxide /carbon dioxide/ n. 二氧化碳
*trap /trap/ vt. 吸收;使落入险境
harmful /ˈharmful/ adj. 有害的
therefore /ˈtherefore/ adv. 因此
*lung /lung/ n. 肺
slow down (使) 慢下来
sadly /ˈsadly/ adv. 不幸地;悲伤地
ton /ton/ n. 吨
harm /harm/ vt. 伤害,损害
*wildlife /ˈwildlife/ n. 野生生物
*topic /ˈtopic/ n. 话题
quite a few 相当多,不少
noisy /ˈnoisy/ adj. 充满噪声的;吵闹的
*system /ˈsystem/ n. 系统;体系
cause /cause/ vt. 使发生,造成,导致
*damage /ˈdamage/ vt. 损害,毁坏
north-east /north-east/ n. , adj. & adv. 东北;东北方的;向东北方
cover /ˈcover/ n. 躲避处;罩子
*rare /rare/ adj. 稀罕的,珍贵的
*red-crowned crane /red-crowned crane/ n. 丹顶鹤
stay /stay/ n. 停留,逗留
*daytime /ˈdaytime/ n. 白天
lead /lead/ vi. 造成 (后果)
lead to 导致
*mud /mud/ n. 泥,淤泥,泥浆
create /kriˈcreate/ vt. 创建,创造


### Unit 8
sound /sound/ adj. 健康的,无损伤的
safe and sound 安然无恙
emergency /emergency/ n. 紧急情况
situation /situation/ n. 情况
*heating /ˈheating/ n. 供暖
lightning /ˈlightning/ n. 闪电
office /ˈoffice/ n. 办公室,办公楼
homeless /ˈhomeless/ adj. 无家可归的
coach /coach/ n. 长途汽车
road /road/ n. 道路
accident /ˈaccident/ n. 事故
*typhoon /typhoon/ n. 台风
terrible /ˈterrible/ adj. 可怕的
state /state/ n. 状态,情况
fireman /ˈfireman/ n. (pl. firemen) 消防员
traffic /ˈtraffic/ n. 交通
*slight /slight/ adj. 轻微的
shake /shake/ n. , vi. & vt. 摇动
thunder /ˈthunder/ n. 雷声
*bomb /bomb/ n. 炸弹
shout /shout/ vi. & n. 呼喊,喊叫
fear /fear/ n. 恐惧,害怕
in fear 恐惧地,害怕地
direction /direction/ n. 方向
in all directions 四处,到处
*brick /brick/ n. 砖
silent /ˈsilent/ adj. 安静的
nervous /ˈnervous/ adj. 焦虑的;胆怯的
beat /beat/ vi. & vt. (使) 规律作响或运动;用力敲打
say to oneself 暗想;自言自语
calm /calm/ vi. & vt. (使) 平静, (使) 镇静
calm down (使) 平静
since /since/ conj. 因为,既然
weak /weak/ adj. 虚弱的
voice /voice/ n. 嗓音,说话声,唱歌声
except /ɪkˈexcept/ prep. (= except for) 除…之外
smoke /smoke/ n. 烟
burn /burn/ vi. 着火
vt. & vi. (使) 烧毁,烧伤
put out 扑灭,熄灭
heavily /ˈheavily/ adv. 大量地
guess /guess/ vt. & vi. 猜测,估计
hat /hat/ n. (常指带檐的) 帽子
clear /clear/ vt. 清除,清理
policeman /policeman/ n. (pl. policemen) (男) 警察
ache /ache/ n. & vi. 疼痛
postman /ˈpostman/ n. (pl. postmen) 邮递员
airport /ˈairport/ n. 机场
passport /ˈpassport/ n. 护照
close /close/ adj. 差一点儿,险些
report /report/ vi. & vt. 报道;汇报
*bush fire /bush fire/ n. 山林大火
so far 迄今为止
including /ɪnˈincluding/ prep. 包括…在内
sign /sign/ n. 标牌,指示牌
avoid /əˈavoid/ vt. 避免,防止
wound /wound/ n. 伤,伤口
bleed /bleed/ vi. 流血,失血
press /press/ vt. & vi. 按,压
*firmly /firmly/ adv. 紧紧地
right away 立即,马上
*tidal wave /tidal wave/ n. 海啸,潮汐波
warn /warn/ vt. & vi. 警告,告诫
`.replace(/\u200b/g, '').trim(),
  "初二下册": `
### Unit 1
past /pɑːst/ n. 过去
present /ˈpreznt/ n. 现在，目前
just /dʒʌst/ adv. 刚才
used to （用于过去持续或经常发生的事）曾经
since /sɪns/ conj. 自…以来
ever /ˈevə(r)/ adv. 曾经
northern /ˈnɔːðən/ adj. 北方的，北部的
married /ˈmærid/ adj. 已婚的，结婚的
wife /waɪf/ n. （pl. wives）妻子
block /blɒk/ n. 街区
since /sɪns/ prep. 自…以来
over /ˈəʊvə(r)/ prep. 在…期间
turn … into … 把…变成…
pollution /pəˈluːʃn/ n. 污染；污染物
factory /ˈfæktri; ˈfæktəri/ n. 工厂
waste /weɪst/ n. 废料；废品
realize /ˈriːəlaɪz; ˈrɪəlaɪz/ （= realise）vt. & vi. 意识到；实现
*improve /ɪmˈpruːv/ vt. & vi. 改进，改善
situation /ˌsɪtʃuˈeɪʃn/ n. 形势，情况
in some ways 在某种程度上
impossible /ɪmˈpɒsəbl/ adj. 不可能的
before /bɪˈfɔː(r)/ adv. 以前，过去
lonely /ˈ选手li/ adj. 孤独的，寂寞的
from time to time 不时，有时，偶尔
anyway /ˈeniweɪ/ adv. 尽管，即使这样
husband /ˈhʌzbənd/ n. 丈夫
interview /ˈɪntəvjuː/ n. 采访；会见
all one's life 一生
yet /jet/ adv. 还
recently /ˈriːsntli/ adv. 近来，最近
past /pɑːst/ adj. 过去的
environment /ɪnˈvaɪrənmənt/ n. 环境
*transport /ˈtrænspɔːt/ n. 交通车辆，运输工具
condition /kənˈɪʃn/ n. 环境，条件，状况
return /rɪˈtɜːn/ vi. 返回
last /lɑːst/ adv. 最近，上一次；最后
abroad /əˈbrɔːd/ adv. 到（在）国外
primary /ˈpraɪməri/ adj. 小学教育的；初级的
keep in touch 保持联系
communicate /kəˈmjuːnɪkeɪt/ vi. & vt. 交流，交际
communication /kəˌmjuːnɪˈkeɪʃn/ n. 交流，交际
exactly /ɪɡˈzæktli/ adv. （答语）正是，没错
be/get used to 习惯于，适应于
*narrow /ˈnærəʊ/ adj. 狭窄的
open space n. 开阔的空地


### Unit 2
travelling /ˈtrævlɪŋ/ n <英>旅行
= <美>traveling
*hey /heɪ/ excl. 嘿，喂
miss /mɪs/ vt. 想念，思念
fantastic /fænˈtæstɪk/ adj. 极好的，美妙的
*indoor /ˈɪndɔː(r)/ adj. （在）室内的
*roller coaster /ˈrəʊlə kəʊstə(r)/ n. （游乐场的）过山车，环滑车
speed /spiːd/ n. 速度
ride /raɪd/ n. 乘坐（游乐设施）
cartoon /kɑːˈtuːn/ n. 卡通片，动画片
*character /ˈcharacter/ n. 人物
such /such/ det. & pron. 这样的（人或物）
such as 例如
*parade /parade/ n. （庆祝）游行
magic /magic/ n. 魔法
pie /pie/ n. 派，馅饼
feel /feel/ vt. 感觉到，意识到
couple /couple/ n. 两人，两件事物；几个人，几件事物
a couple of 一对；几个，几件
at the end of 在…末尾
*castle /ˈcastle/ n. 城堡
sand /sand/ n. 沙；沙滩
over /over/ adv. 结束
marry /marry/ vi. & vt. 结婚，嫁，娶
dead /dead/ adj. 死的
*beauty /ˈbeauty/ n. 美丽；美人
*seaside /ˈseaside/ adj. 海边的
*theme /theme/ park n. 主题公园
*sailing /ˈsailing/ n. 帆船运动，航行
except /except/ prep. 除了…以外
*view /view/ n. 景色，风景
mountain /ˈmountain/ n. 高山
business /ˈbusiness/ n. 公事；商业；生意
on business 出差
direct /direct/ adj. 直达的，直接的
*flight /flight/ n. 航班；航行
point /point/ n. 要点
*detail /detail/ n. 细节
delicious /delicious/ adj. 美味的，可口的
*seafood /ˈseafood/ n. 海鲜
airport /ˈairport/ n. 机场
relative /ˈrelative/ n. 亲戚


### Unit 3
*online /ˌonline/ adj. 联网的，在线的
programme /ˈprogramme/ n <英>节目；计划，方案
= <美>program
*remote control /remote control/ n. 遥控器
*ah /ah/ excl. （表示惊奇、高兴等）啊
*channel /ˈchannel/ n. 频道
keyboard /ˈkeyboard/ n. 键盘
unit /ˈunit/ n. 机件；单位
main unit n. （电脑）主机
mouse /mouse/ n. （pl. mice或mouses）鼠标
screen /screen/ n. 显示屏，屏幕
*word processing /ˈword processing/ n. 文字处理
receive /receive/ vt. 收到，接到
guide /guide/ n. 导游，向导
*icon /ˈicon/ n. 图标
*click /click/ vi. & vt. 点击
Asia /ˈAsia/ n. 亚洲
Africa /ˈAfrica/ n. 非洲
Europe /ˈEurope/ n. 欧洲
America /America/ n. 美洲
world-famous adj. 世界著名的，举世闻名的
trade /trade/ n. 贸易
southern /ˈsouthern/ adj. 南方的，南部的
international /ˌinternational/ adj. 国际的
*gather /ˈgather/ vi. & vt. 聚集，集合
huge /huge/ adj. 巨大的
*darkness /ˈdarkness/ n. 黑暗
island /ˈisland/ n. 岛屿
several /ˈseveral/ det. & pron. 几个，数个
*lawn /lawn/ n. 草坪
relax /relax/ vi. 放松，休息
hard /hard/ adj. 辛苦的；艰难的
*musical /ˈmusical/ n. 音乐剧
so much for sth （表示就某事讲完了）关于…就讲这么多，…到此为止
bottom /ˈbottom/ n. 底，底部
pick /pick/ vt. 挑选
play /play/ n. 戏剧，剧本
website /ˈwebsite/ n. 网站
dream /dream/ vi. & vt. 做梦，梦想
dream of/about 梦想；想像
passport /ˈpassport/ n. 护照
coast /coast/ n. 海岸
*sail /sail/ n. 帆
Australian /Australian/ adj. 澳大利亚（人）的
opposite /ˈopposite/ n. 对立的人（或物）
mind /mind/ vt. & vi. 介意
print /print/ vi. & vt. 打印；印刷
pleasure /ˈpleasure/ n. 高兴，乐意
my pleasure 不客气，很乐意效劳
book /book/ vt. & vi. 预订，订（房间、车票等）
England /ˈEngland/ n. （英国）英格兰
queen /queen/ n. 女王
pound /pound/ n. 英镑
be made up of 由…组成
European /ˌEuropean/ adj. 欧洲的
dollar /ˈdollar/ n. 美元


### Unit 4
read /read/ n. 读物
cooking /ˈcooking/ n. 烹饪，烹调
*novel /ˈnovel/ n. 小说
knowledge /ˈknowledge/ n. 知识
spare /spare/ adj. 空闲的；多余的
French /French/ adj. 法国（人）的
writer /ˈwriter/ n. 作者，作家
ugly /ˈugly/ adj. 丑陋的
touch /touch/ vt. 感动，触动
against /against/ prep. 紧靠，碰，撞
be tired out 筋疲力尽
tie /tie/ vt. 捆，绑
over /over/ prep. 从一边到另一边
stomach /ˈstomach/ n. 腹部；胃
until /until/ conj. 直到…为止
finger /ˈfinger/ n. 手指
tiny /ˈtiny/ adj. 极小的
fall over 摔倒
continue /continue/ vt. & vi. 继续
either /either/ adv. （否定句中）也
manage /ˈmanage/ vt. & vi. 设法完成；管理
lift /lift/ vt. 举起，抬高；提高
army /ˈarmy/ n. 大批，人群
must /must/ modal v. 应该，必须；一定
unable /unable/ adj. 不能的，不会的
shoulder /ˈshoulder/ n. 肩膀
hand /hand/ vi. 交；递，给
hand in 上交，递交
and so on …等等
review /review/ n. 评论
return /return/ vt. 归还
on time 准时
*renew /renew/ vt. 续借；更新；重新开始
*series /series/ n. 一系列；系列节目
*publishing /publishing/ house n. 出版社
refuse /refuse/ vt. & vi. 拒绝，回回绝
*publish /publish/ vt. 出出版
so far 到目前为止
success /success/ n. 成功
translate /translate/ vt. & vi. 翻译
sales /sales/ n. [复]销售量
copy /copy/ n. 一本（份，册）；副本
Canadian /Canadian/ adj. 加拿大（人）的
at a time 每次，依次
*online /ˌonline/ adv. 在线，联网
*sail /sail/ vt. & vi. 航行
*hidden /ˈhidden/ adj. 隐藏的
*confidence /ˈconfidence/ n. 信心
experience /experience/ n. 经历，经验
advice /advice/ n. 建议，忠告，劝告
*librarian /librarian/ n. 图书管理员
habit /ˈhabit/ n. 习惯
*classical /ˈclassical/ adj. 古典的
opposite /ˈopposite/ prep. 在…对面；与…相反
open up 开启；开创；开辟


### Unit 5
*manners /ˈmanners/ n [复]礼貌，礼仪；规矩
*eh /eh/ excl. 嗯，什么，啊
cut in (on sb/sth) 打断（谈话），插嘴
politely /politely/ adv. 礼貌地
litter /litter/ n. 垃圾，杂物
*tap /tap/ n. 水龙头；旋塞
run /run/ vi. 流动
pick /pick/ vt. 采，摘
*obey /obey/ vt. & vi. 遵守，顺从
*queue /queue/ vi. （人、车等）排队等候
turn /turn/ n. 轮流，（轮流的）顺序
proper /proper/ adj. 符合习俗的；正确的
*greet /greet/ vt. 问候，打招呼
shake sb's hand 与某人握手
kiss /kiss/ n. 亲吻
close /close/ adj. 亲密的；严密的
conversation /conversation/ n. （非正式）交谈，谈话
avoid /avoid/ vt. 避免
subject /ˈsubject/ n. 话题；主题
*behave /behave/ vi. & vt. 表现
public /ˈpublic/ n. 民众，群体
in public 公开地，在别人面前
push /push/ vi. & vt. 推，挤
push in <英>插队，加塞
= <美>cut in
*bump /bump/ vi. & vt. 撞，碰
in one's way 挡住某人的路
touch /touch/ vt. 触摸，碰
excuse /excuse/ vt. 原谅，宽恕
excuse me 劳驾
till /till/ conj. 到…时，直到…为止
as well (as) 也，还有
loudly /loudly/ adv. 大声地
as /as/ conj. 正如，如同
*saying /saying/ n. 谚语，格言
*Roman /Roman/ n. 罗马人
by accident 偶然，意外地
discussion /discussion/ n. 讨论
express /express/ vt. 表达
public /ˈpublic/ adj. 公共的，公开的
explain /explain/ vt. & vi. 解释
keep sb from sth 保护，使免受
warn /warn/ vt. & vi. 警告，告诫
parking /ˈparking/ n. 停车
litter /litter/ vi. & vt. 乱丢杂物
successful /successful/ adj. 成功的
sometime /sometime/ adv. （=some time）在某时
soon after 不久以后
risk /risk/ vt. 冒险做
*worm /worm/ n. 软体虫，蠕虫
pain /pain/ n. 痛，疼痛
*gain /gain/ n. 收获
*indeed /indeed/ adv. 真正地
practice /practice/ n. 练习；训练；实践
candle /candle/ n. 蜡烛
purpose /purpose/ n. 目的
*content /content/ n. 内容；目录
*conclusion /conclusion/ n. 总结，归纳
guest /guest/ n. 客人，宾客
*host /host/ n. 主人；主持
above all 首要的是
impolite /impolite/ adj. 不礼貌的


### Unit 6
train /train/ vi. & vt. 接受训练；培训，训练
the Olympic /Olympic/ Games （= the Olympics）n. 奥林匹克运动会
support /support/ vt. 支持
meaningful /meaningful/ adj. 有意义的
blind /blind/ adj. 瞎的
deaf /deaf/ adj. 聋的
*disabled /disabled/ adj. 残疾的
elderly /ˈelderly/ adj. 年老的
homeless /homeless/ adj. 无家可归的
*volunteer /volunteer/ vi. & vt. 志愿做，义务做
expect /expect/ vt. & vi. 期待，指望；预料
*adult /adult/ n. 成年人
*intellectual /intellectual/ adj. 智力的
*disability /disability/ n. 缺陷，障碍
chance /chance/ n. 机会
*event /event/ n. （运动）比赛项目；大事
similar /similar/ adj. 同样的，类似的
give up 放弃
necessary /necessary/ adj. 必须的，必要的
training /training/ n. 培训，训练
task /task/ n. 任务，工作
*athlete /athlete/ n. 运动员
coach /coach/ n. 教练
gold /gold/ n. 黄金；金牌
silver /silver/ n. 银；银牌
*confident /confident/ adj. 自信的
background /background/ n. 背景
closely /closely/ adv. 密切地
achieve /achieve/ vt. 实现，达到
prize /prize/ n. 奖赏，奖品
*donate /donate/ vt. 捐献
*charity /charity/ n. 慈善；慈善机构
*organization /organization/（= organisation）n. 机构，组织
*one-to-one adv. 一对一地
= <美>one-on-one
blood /blood/ n. 血
south-west n., adj. & adv. 西南方
north-west n., adj. & adv. 西北方
project /project/ n. 项目，工程；课题
introduction /introduction/ n. 引言；介绍
*disease /disease/ n. 疾病
*operation /operation/ n. 手术
give a helping hand 帮助，伸出援助之手
*survivor /survivor/ n. 幸存者


### Unit 7
especially /especially/ adv. 特别，尤其
basic /basic/ adj. 基础的，基本的
education /education/ n. 教育
*equal /equal/ adj. 平等的
right /right/ n. 权利
spread /spread/ n. 扩散；分布；展开
interviewer /interviewer/ n. 采访者
blindness /blindness/ n. 失明
*mostly /mostly/ adv. 主要地，大部分地
*case /case/ n. 病例；案例
*cure /cure/ vt. 治愈
medical /medical/ adj. 医学的，医疗的
*treatment /treatment/ n. 治疗
patient /patient/ n. 病人
afford /afford/ vt. 买得起；能做
go to hospital 去看病
on board 在飞机（船、火车）上
*operate /operate/ vi. 做手术
proud /proud/ adj. 自豪的，骄傲的
reader /reader/ n. 读者
medicine /medicine/ n. 医学；药
develop /develop/ vi. & vt. 发展；加强
treat /treat/ vt. 治疗；处理
carry on 继续开展，继续下去
*leaflet /leaflet/ n. 传单；散页印刷品
hand out 分发；提出
hold /hold/ vt. 举行
set /set/ vt. & vi. 创建，建立
set up 建起，设立
*including /including/ prep. 包括，包含
war /war/ n. 战争
*organize /organize/ （= organise）vt. 组织
pale /pale/ adj. 苍白的
matter /matter/ n. 事情，问题
check /check/ n. 检查
secretary /secretary/ n. 秘书
make up one's mind 决定
India /India/ n. 印度
officer /officer/ n. 官员


### Unit 8
dig /dig/ vi. & vt. 挖（洞，沟等）
serious /serious/ adj. 认真的，严肃的
*breadfruit /breadfruit/ n. 面包果
*reduce /reduce/ vt. & vi. 减少，降低
turn off 关上（开关）
*recycle /recycle/ vt. 回收利用，循环利用
wise /wise/ adj. 明智的，充满智慧的
*plastic /plastic/ n. 塑料
separate /separate/ vt. & vi. 分开，隔开
*recycling /recycling/ n. 回收利用，循环利用
allow /allow/ vt. 允许
cut down 砍伐
punish /punish/ vt. 处罚，惩罚
fine /fine/ vt. 罚款
*limit /limit/ vt. 限制
depend /depend/ vi. 依靠，依赖，指望
depend on/upon 依靠；取决于
rich /rich/ adj. 丰富的；富有的
*resource /resource/ n. 资源
wisely /wisely/ adv. 明智地，充满智慧地
run out 用完，耗尽
produce /produce/ vt. 导致，产生
difference /difference/ n. 差异，不同（之处）
make a difference (to sb/sth) （对…）有影响，起作用
*poster /poster/ n. 海报
*display /display/ vt. & vi. 展示；陈列
pollute /pollute/ vt. 污染
*harm /harm/ vt. 伤害；损害
living /living/ adj. 活着的，活的
survey /survey/ n. 调查
empty /empty/ adj. 空的
*dust /dust/ n. 灰尘，尘土
harmful /harmful/ adj. 有害的
*soil /soil/ n. 土壤
in place 在正确位置
coal /coal/ n. 煤
oil /oil/ n. 石油；原油；食用油
*gas /gas/ n. 气体；煤气
form /form/ vt. & vi. 形成
carelessly /carelessly/ adv. 满不在乎地；粗心地
*reuse /reuse/ vt. 再使用
simple /simple/ adj. 简单的
step /step/ n. 步骤；措施
*power /power/ n. 电力；力量
`.replace(/\u200b/g, '').trim(),
  "初三上册": `
### Unit 1
eat up 吃完，吃光
*creative /kriˈeɪtɪv/ adj. 有创造力的；创造性的
*curious /ˈkjʊəriəs/ adj. 好奇的
*energetic /ˌenəˈdʒetɪk/ adj. 精力充沛的
*modest /ˈmɒdɪst/ adj. 谦虚的
*organized /ˈɔːɡənaɪzd/ adj. (also organised) 有条理的；有效率的
order /ˈorder/ n. 顺序
keep … in order 使…保持井然有序
show off 炫耀
grammar /ˈɡræmə(r)/ n. 语法
come up with 想出（主意）
neither /ˈnaɪðə(r)/; ˈniːðə(r)/ conj. （否定句中）两者之一不
nor /nɔː(r)/ conj. 也不
neither … nor … 既不…也不…
*accountant /əˈkaʊntənt/ n. 会计
born /bɔːn/ adj. 天生的
*impress /ɪmˈpres/ vt. 给…留下印象
*sculpture /ˈskʌlptʃə(r)/ n. 雕塑，雕像
praise /preɪz/ n. 赞扬，表扬
*sales department /dɪˈpɑːtmənt/ n. 销售部
general /ˈdʒenrəl/ adj. 总的；普遍的；首席的
race /reɪs/ n. 竞赛；赛跑
either … or … 不是…就是…，或者…或者…
lead /liːd/ n. 领先地位；榜样
take the lead 处于领先地位
fall behind 落后
*challenge /ˈtʃælɪndʒ/ n. 挑战
*chief /tʃiːf/ adj. 主要的，首要的
high-speed adj. 高速的
connect /kəˈnekt/ vt. 连接
connect to/with 与…相连，连接
miss /mɪs/ n. 错误，过失
as good as 和…几乎一样，简直是
attention /əˈtenʃn/ n. 注意，专心
pay attention to 注意
standard /ˈstændəd/ n. 标准
pioneer /ˌpaɪəˈnɪə(r)/ n. 先锋，开拓者
*surgeon /ˈsɜːdʒən/ n. 外科大夫
carelessness /ˈkeələsnəs/ n. 粗心
*extra /ˈekstrə/ adj. 额外的；附加的
*devote /dɪˈvəʊt/ vt. 把…贡献，把…专用于
*respect /rɪˈrespect/ vt. 尊敬，尊重
*suitable /ˈsuitable/ adj. 合适的；适宜的
*partner /ˈpartner/ n. 搭档，合作伙伴
impatient /ɪmˈimpatient/ adj. 不耐烦的，急躁的
think twice (about sth) 三思而行
do the dishes 洗碗
*lunar /ˈlunar/ adj. 月球的
calendar /ˈcalendar/ n. 日历；挂历
animal sign n. 生肖
*represent /ˌrepresent/ vt. 代表；象征
appear /appear/ vi. 出现
fixed /fixed/ adj. 固定的
*cycle /cycle/ n. 循环
in all 总共，总计
star sign n. 星座
divide /divide/ vt. & vi. 分开，分
divide … into … 把…分成…
*powerful /ˈpowerful/ adj. 有力的；强大的
shape /shape/ vt. 使成形，塑造
speech /speech/ n. 演说，讲话，发言；台词
absent /ˈabsent/ adj. 缺席的
*monitor /ˈmonitor/ n. 班长
*position /position/ n. 职位；位置；名次
agree with sb 同意某人（的看法）


### Unit 2
*indigo /ˈindigo/ n. 靛蓝，靛青
*violet /ˈviolet/ n. 紫罗兰色
*rainbow /ˈrainbow/ n. 彩虹
*mood /mood/ n. 心情，情绪
influence /influence/ vt. 影响
whether /whether/ conj. 是否
*characteristic /characteristic/ n. 特征；品质
*calm /calm/ adj. 平静的，沉着的
*relaxed /relaxed/ adj. 放松的；自在的
peace /peace/ n. 安宁；和平；和睦
sadness /ˈsadness/ n. 悲哀，忧伤
*purity /ˈpurity/ n. 纯洁
*wedding /ˈwedding/ n. 婚礼，结婚庆典
*prefer /prefer/ vt. 宁愿选择，更喜欢
create /create/ vt. 造成，引起；创造，创建
feeling /feeling/ n. 感觉，感受
cheer up 使振作起来
*remind /remind/ vt. 提醒；使想起
*wisdom /ˈwisdom/ n. 智慧
as /as/ conj. 因为
*envy /ˈenvy/ n. 妒忌；羡慕
*green with envy 妒忌的，眼红的
require /require/ vt. 需要，要求
*strength /strength/ n. 力量
heat /heat/ n. 热
difficulty /ˈdifficulty/ n. 困难；费力
have difficulty (in)doing sth 做某事费劲
decision /decision/ n. 决定
relationship /relationship/ n. 关系
certainly /ˈcertainly/ adv. 当然；必定地，无疑地
everyday /ˈeveryday/ adj. 每天的；日常的
personal /ˈpersonal/ adj. 个人的；私人的
*suit /suit/ vt. 适合
*celebration /celebration/ n. 庆祝；庆祝活动
ancient /ˈancient/ adj. 古代的，古老的
*therapy /ˈtherapy/ n. 疗法；治疗
discover /discover/ vt. 发现，发觉
*teens /teens/ n [复] 十几岁（13至19岁之间）
promise /ˈpromise/ vt. & vi. 承诺，允诺
or /or/ conj. 否则
work /work/ vi. 奏效，产生预期的效果
practise /ˈpractise/ vt. 从事，执业
*stressed /stressed/ adj. 紧张的，有压力的
suggest /suggest/ vt. 建议
would rather (=’d rather) 宁愿，更喜欢
trust /trust/ n. 信任
*calm /calm/ n. 平静，镇静
*warmth /warmth/ n. 温暖，暖和；热情
handbag /ˈhandbag/ n. 女用皮包，手提包
match /match/ n. 相配；般配
*balance /ˈbalance/ vt. 使…平衡


### Unit 3
*teenage /ˈteenage/ adj. 青少年的
mark /mark/ n. 分数
mad /mad/ adj. 发疯的；生气的
drive sb mad 使人受不了
exam /exam/ n. (= examination)考试，测试
perhaps /perhaps/ adv. 或许，可能
deal /deal/ vi. 处理
deal with 处理，对付
choice /choice/ n. 选择
but /but/ conj. & prep. 除…外；只有
stay up 熬夜
awake /awake/ adj. 醒着的
hardly /ˈhardly/ adv. 几乎不
imagine /imagine/ vt. & vi. 想象，设想
doubt /doubt/ vt. 怀疑
worth /worth/ adj. 值得；值…钱
be worth doing sth 值得做某事
suggestion /suggestion/ n. 建议
cause /cause/ n. 原因
strict /strict/ adj. 严格的，严厉的
be strict with sb 对某人要求严格
stay out 待在户外；（晚上）不回家
schoolwork /ˈschoolwork/ n. 课业
valuable /ˈvaluable/ adj. 宝贵的；贵重的
friendship /ˈfriendship/ n. 友谊
list /list/ n. 清单
work out 算出；解决
according to /according to/ prep. 根据
whom /whom/ pron. 谁（宾格）
silence /ˈsilence/ n. 安静，寂静；沉默
worry /ˈworry/ n. 担心；令人担忧的事
method /ˈmethod/ n. 方法
solve /solve/ vt. 解决；解答
dictionary /ˈdictionary/ n. 字典
*youth /youth/ worker n. 青少年辅导员
reply /reply/ n. 答复，回答
chemistry /ˈchemistry/ n. 化学
laugh at 嘲笑
*bookworm /ˈbookworm/ n. 书虫，书呆子
progress /ˈprogress/ n. 进展，进步
worried /worried/ adj. 担心的，烦恼的
go over 复习；回顾
aloud /aloud/ adv. 大声地；出声地
pronounce /pronounce/ vt. 发音
correctly /correctly/ adv. 正确地
pronunciation /pronunciation/ n. 发音
mention /ˈmention/ vt. 提及；说起
don’t mention it 不客气
*stress /stress/ n. 精神压力，紧张
be of sb’s age 与…同龄的


### Unit 4
on one’s mind 挂在心上；惦念
time /time/ n. 时期，时代
whenever /whenever/ conj. 无论何时
through /through/ prep. 以，凭借
as soon as 一…就
deal /deal/ n. 很多
a great deal (of) 大量，许多
*junior high /junior high/ n. <美>初级中学
try out for sth 参加…选拔（或试演）
lose heart 泄气，灰心
score /score/ vt. & vi. 得分
*senior high /senior high/ n. <美>高级中学
*stand /stand/ n. 看台
change one’s mind 改变主意
leader /ˈleader/ n. 领导者
name /name/ vt. 命名
university /university/ n. 大学
simply /ˈsimply/ adv. 仅仅；简直
*junior college n. <美>两年制专科学校
national /ˈnational/ adj. 国家的
*championship /championship/ n. 锦标赛，大赛
succeed /succeed/ vi. 成功
succeed in doing sth 成功地做某事
*scholarship /scholarship/ n. 奖学金
although /although/ conj. 尽管，虽然
*graduate /graduate/ vi. 毕业
force /force/ vt. 强迫，迫使
*league /league/ n. 联盟，社团
remain /remain/ vi. 逗留；保持不变
take notice of 注意，察觉
achievement /achievement/ n. 成就，成绩
*prove /prove/ vt. 证明
matter /ˈmatter/ vi. 要紧，有重大影响
against /against/ prep. 对抗；与…相反；违反
break out 爆发
record /ˈrecord/ n. 记录
*symbol /symbol/ n. 象征
victory /ˈvictory/ n. 胜利
spirit /ˈspirit/ n. 精神；幽灵；灵魂
*Jew /Jew/ n. 犹太人
go into hiding /hiding/ 躲藏起来
*Nazi /Nazi/ adj. 纳粹的
die of/from 死于
German /ˈGerman/ adj. 德国（人）的
*Nazi /Nazi/ n. 纳粹分子
thought /thought/ n. 想法，看法，主意
*survive /survive/ vt. & vi. 幸存，生存
*admire /admire/ vt. 钦佩，羡慕
courage /ˈcourage/ n. 勇气
in fear of one’s life 为生命安全担忧
unusual /unusual/ adj. 不寻常的
*cell /cell/ n. 细胞
*cancer /ˈcancer/ n. 癌症
surprise /surprise/ n. 惊奇，诧异
to one’s surprise 令某人惊奇的是
research /research/ n. 研究；调查
*death /death/ n. 死，死亡


### Unit 5
*pleasant /ˈpleasant/ adj. 令人愉快的
*drama /ˈdrama/ n. 戏剧；戏剧性事件
*photography /photography/ n. 照相术，摄影
art form /art form/ n. 艺术形式
pop /pop/ n. (= pop music) 流行音乐
*musical /ˈmusical/ adj. 音乐的
*talent /ˈtalent/ n. 天赋，才能
*boundary /boundary/ n. 边界，疆界，界限
*medal /ˈmedal/ n. 奖牌，奖章
present /present/ vt. 颁发；提交
winner /ˈwinner/ n. 获胜者
*composer /composer/ n. 作曲家
central /ˈcentral/ adj. 中心的，中央的
instrument /ˈinstrument/ n. 乐器；工具；器械
common /ˈcommon/ adj. 普通的，一般的，常见的
object /ˈobject/ n. 物品，东西
stone /stone/ n. 石头
musician /musician/ n. 音乐家
be known/famous for 因…而著名
control /control/ vt. 控制，支配
*flow /flow/ n. 流动
successfully /successfully/ adv. 成功地
traditional /traditional/ adj. 传统的
bell /bell/ n. 钟，铃
though /though/ conj. 虽然，尽管
dividing line /dividing line/ n. 分界线；界限
highly /ˈhighly/ adv. 高度地；高地
*breath /breath/ n. 呼吸
*out of breath 上气不接下气
last /last/ vi. 持续
concert /ˈconcert/ n. 音乐会
*folk /folk/ n. (= folk music) 民间音乐
country music n. 乡村音乐
*jazz /jazz/ n. 爵士乐
*rock /rock/ n. (= rock music) 摇滚乐
country /ˈcountry/ n. 乡下，乡村
cowboy /ˈcowboy/ n. 牛仔
guitar /guitar/ n. 吉他
lasting /ˈlasting/ adj. 持久的
value /ˈvalue/ n. 价值
*drum /drum/ n. 鼓
African /ˈAfrican/ adj. 非洲（人）的
American /American/ n. 美国人
African American n. （非洲裔）美国黑人
make up 编；编造
local colour n. 地方特色
tonight /tonight/ adv. 今晚
*literature /literature/ n. 文学
praise /praise/ vt. 赞扬，表扬
gift /gift/ n. 天赋，才能
have a gift for 对…有天赋
mark /mark/ n. 污点，斑点
encourage /encourage/ vt. 鼓励；劝告


### Unit 6
done /done/ adj. 完毕，结束
chat show n. 访谈节目
*comedy /ˈcomedy/ n. 喜剧
*documentary /documentary/ n. 纪录片
*drama series n. 系列剧
game show n. 游戏表演，竞赛节目
real-life adj. 真实生活的
dialogue /ˈdialogue/ n. 对话
*round-up /round-up/ n. （尤指新闻）概要，摘要
up-to-date adj. 最新的；现代的
fan /fan/ n. 迷，狂热爱好者
a number of 一些
coming /ˈcoming/ adj. 即将来临的
cover /ˈcover/ vt. 报道，电视报道
live /live/ adv. 在现场直播，在实况直播
Asian /ˈAsian/ adj. 亚洲（人）的
*vote /vote/ vi. 投票，选举
music video n. (= MV) 音乐视频
*announce /announce/ vt. 宣布，宣告
text message n. 短信，短消息
*murder /murder/ n. 谋杀
*murderer /murderer/ n. 杀人犯，凶手
*horror /horror/ n. 恐怖
direct /direct/ vt. 导演；指导
director /director/ n. 导演
wealthy /ˈwealthy/ adj. 富有的
*mystery /mystery/ n. 神秘；疑案故事
might /might/ modal v. 或许，可能
*scared /scared/ adj. 害怕，恐惧
unless /unless/ conj. 除非
animal-lover n. 喜欢动物的人
*scene /scene/ n. 景象，风光；现场
latest /ˈlatest/ adj. 最新的，最近的
record /record/ vt. 录制，录（像），录（音）
*attack /attack/ vt. & vi. 攻击，进攻
*polar bear n. 北极熊
*male /male/ adj. 雄性的；男（性）的
*studio /studio/ n. 摄影棚；录音室
*minibus /minibus/ n. 小型公共汽车，中巴
*view /view/ vt. 观看
silly /ˈsilly/ adj. 傻的；愚蠢的
waste /waste/ n. 浪费
*twin /twin/ n. 双胞胎之一
*burglar /burglar/ n. 入室窃贼
gun /gun/ n. 枪


### Unit 7
*superstar /ˈsuperstar/ n. 超级明星
in your dreams 你做梦，你妄想
so … that 如此…以至于
action film n. 动作片
*romantic /romantic/ adj. 浪漫的
*science fiction /science fiction/ n. 科幻电影；科幻小说
western /western/ n. 西部电影；西部小说
industry /industry/ n. 工业；产业
such … that 如此…以至于
storyteller /storyteller/ n. 讲故事的人
*script /script/ n. 剧本
all-time adj. 一向的；空前的
actress /ˈactress/ n. 女演员
*loss /loss/ n. 丧失，损失；失败
*humanitarian /humanitarian/ n. 人道主义者
*ballet /ballet/ n. 芭蕾舞；芭蕾舞剧
dancer /ˈdancer/ n. 舞蹈者
*charm /charm/ n. 魅力
catch one’s attention 吸引某人的注意
*insist /insist/ vt. & vi. 坚持认为；坚持
lead /lead/ n. 主角，扮演主角的演员
role /role/ n. 角色
*base /base/ vt. 以…为基础
*major /ˈmajor/ adj. 主要的；较大的
mark /mark/ vt. 表明；标志
*career /career/ n. 生涯，职业
play the role of 扮演…的角色
*princess /princess/ n. 公主
lifetime /lifetime/ n. 终身，一生
*nomination /nomination/ n. 提名
final /ˈfinal/ adj. 最终的，最后的
*appearance /appearance/ n. 出现，露面；外貌
*angel /angel/ n. 天使
*beyond /beyond/ prep. 超出，除…之外
*effort /effort/ n. 努力；艰难的尝试
pass away （委婉语）去世
peacefully /peacefully/ adv. 宁静地；和平地
*attractive /attractive/ adj. 漂亮的，有吸引力的
rush hour n. 交通高峰期
park /park/ vt. & vi. 停车
car park n. 停车场
row /row/ n. （一）排，（一）行
*amazed /amazed/ adj. 大为惊奇
mistake /mistake/ vt. 误以为
mistake … for … 把…误认为…
kung fu /kung fu/ n. 功夫
DVD /DVD/ abbr (= digital videodisc) 数码影碟
actor /ˈactor/ n. 演员
*tale /tale/ n. 故事；讲述，叙述
*dinosaur /dinosaur/ n. 恐龙
fall in love with sb 爱上某人
special offer n. 特价优惠
cancel /cancel/ vt. 取消；终止
neither /neither/ adv. 也不
stupid /ˈstupid/ adj. 愚蠢的
*stuntman /stuntman/ n. 特技替身演员
consider /consider/ vt. 认为；考虑


### Unit 8
*detective /detective/ n. 侦探，警探
*clue /clue/ n. 线索
missing /ˈmissing/ adj. 缺少的；丢失的
*murder /murder/ vt. 谋杀，杀害
*suspect /suspect/ n. 犯罪嫌疑人
*medium /ˈmedium/ adj. 中等的
untidy /untidy/ adj. 不整洁的
*guilty /ˈguilty/ adj. 有罪的
truth /truth/ n. 事实，真相
guess /guess/ vt. 猜，猜测
lie /lie/ vi. 说谎
*confirm /confirm/ vt. 证实，确认
*victim /ˈvictim/ n. 受害者，牺牲品
*crime /crime/ n. 犯罪活动；罪行
somewhere /somewhere/ adv. 在某处
*contact /contact/ vt. 联系
wound /wound/ vt. 使…受伤
*bleed /bleed/ vi. 流血，出血
enemy /ˈenemy/ n. 仇人，敌人，反对者
single /ˈsingle/ adj. 单身s的；单个的
*well-paid adj. 收入高的
*charge /charge/ vt. 指控，控告
break into 强行闯入
*system /system/ n. 系统
suppose /suppose/ vt. 猜想，假定，料想
only /ˈonly/ adj. 仅有的，唯一的
*witness /ˈwitness/ n. 目击者；证人
report /report/ vt. 举报，报告
*breathe /breathe/ vi. & vt. 呼吸
heavily /heavily/ adv. 沉重地；猛烈地
*reward /reward/ n. 报酬，奖金
*arrest /arrest/ n. 逮捕
vt. & vi. 逮捕
couple /couple/ n. 夫妇，一对
*fingerprint /fingerprint/ n. 指纹，手印
probably /ˈprobably/ adv. 大概，或许
*criminal /ˈcriminal/ adj. 犯罪的，犯法的
*female /ˈfemale/ adj. 女（性）的；雌性的
boss /boss/ n. 老板，上司
*commit /commit/ vt. 犯（罪）
turn out 原来是，结果是
have nothing to do with 与…无关
hurry /ˈhurry/ n. 急忙，匆忙
in a hurry 急忙，赶快
*kidnapping /kidnapping/ n. 绑架，劫持
wealth /wealth/ n. 财富
*prison /prison/ n. 监狱
in prison 坐牢
*kidnap /kidnap/ vt. 绑架，劫持
safety /ˈsafety/ n. 安全，保险
lock /lock/ vt. 锁
shut /shut/ vt. 关上，封闭；合拢
guard /guard/ vt. 守卫，保卫
guard against sth 防范，提防（某事）
*necklace /ˈnecklace/ n. 项链
*theft /theft/ n. 偷窃
get along/on with 与…和睦相处
*jewellery /jewellery/ n. <英>[总称]珠宝 = <美>jewelry
steal /steal/ vt. 偷，窃取
`.replace(/\u200b/g, '').trim(),
  "初三下册": `
### Unit 1
tiring /ˈtaɪərɪŋ/ adj. 使人疲劳的，累人的
step /step/ n. 台阶；梯级
*Chinese knot /nɒt/ n. 中国结
*Chinese opera n. 中国戏曲
*Chinese paper-cutting n. 中国剪纸
chopsticks /ˈtʃɒpstɪks/ n. [复]筷子
*dragon dance n. 舞龙
middle /ˈmɪdl/ n. 中间，中央
in the middle of 在…中间
*emperor /ˈempərə(r)/ n. 皇帝
raising /ˈreɪzɪŋ/ n. 升高
flag /flæg/ n. 旗帜
*landscape /ˈlændskeɪp/ n. 风景；地形
*attraction /əˈtrækʃn/ n. 向往的地方；吸引
*watchtower /ˈwɒtʃtaʊə(r)/ n. 瞭望塔
*wonder /ˈwʌndə(r)/ n. 奇迹
lie /laɪ/ vi. 位于
shape /ʃeɪp/ n. 形状，外形
underground /ˌʌndəˈɡraʊnd/ adj. 地下的
*cave /keɪv/ n. 洞穴
hang /hæŋ/ vi. & vt. 垂下；悬挂
point /pɔɪnt/ vi. 指，指向
*upwards /ˈʌpwədz/ adv. 向上
*hire /ˈhaɪə(r)/ vt. 租用；雇用
eastern /ˈiːstən/ adj. 东部的，东方的
south-east n., adj. & adv. 东南方
*location /ləʊˈ开/ n. 地点，方位
take up 占据（空间）；占用（时间）
quarter /ˈkwɔːtə(r)/ n. 四分之一
either /ˈaɪðə(r); iːðə(r)/ det. & pron. 两者之一
level /ˈlevl/ n. 水平
service /ˈsɜːvɪs/ n. 服务；工作
Japanese /ˌdʒæpəˈniːz/ adj. 日本（人）的
state /steɪt/ n. 国家；州
*Hindi /ˈhɪndi/ n. 印地语
*billion /ˈbɪljən/ num. 十亿
population /ˌpɒpjuˈleɪʃn/ n. 人口
*iron /ˈaɪən/ n. 铁
IT /aɪ ˈtiː/ abbr. (= information technology) 信息技术
technology /tekˈnɒlədʒi/ n. 技术
*custom /ˈkʌstəm/ n. 风俗，习俗
fair /feə(r)/ n. 集市；庙会；展览会
*sari /ˈsɑːri/ n. 沙丽（印度妇女民族服饰）
Indian /ˈɪndiən/ adj. 印度（人）的


### Unit 2
inventor /ɪnˈventə(r)/ n. 发明者
invent /ɪnˈvent/ vt. 发明
*explorer /ɪkˈsplɔːrə(r)/ n. 探险者；考察者
South African /saʊθ ˈæfrɪkən/ n. 南非人
fighter /ˈfaɪter/ n. 斗士，战斗者；战斗机
invention /ɪnˈvenʃn/ n. 发明物；创意
*Italian /ɪˈtæliən/ n. 意大利人
European /ˌjʊərəˈpiːən/ n. 欧洲人
Russian /ˈrʌʃn/ n. 俄罗斯人
pilot /ˈpaɪlət/ n. 飞行员
command pilot n. 飞行指挥
*licence /ˈlaɪsns/ n. <英>执照，许可证
= <美>license
*navy /ˈneɪvi/ n. 海军
serve /sɜːv/ vi. & vt. 服役；服务，招待
test /test/ vt. 测试，检验
*aircraft /ˈeəkrɑːft/ n. [单复同]飞机，航空器
*astronaut /ˈæstrənɔːt/ n. 宇航员
*spacecraft /ˈspeɪskrɑːft/ n. [单复同]宇宙飞船，航天器
*spin /spɪn/ vi. 快速旋转
control /kənˈtrəʊl/ n. 控制，支配
out of control 失去控制，无法管理
order /ˈɔːdə(r)/ n. 命令，指挥，要求
cut ... short 缩短
Pacific /pəˈsɪfɪk/ adj. 太平洋的
*ocean /ˈəʊʃn/ n. 海洋
land /land/ vt. & vi. （使）着陆，（使）降落
step /step/ n. 一步
*giant /ˈgiant/ adj. 巨大的；伟大的
*leap /leap/ n. 跳跃；跃升
*mankind /mankind/ n. 人类
step /step/ vi. 走，跨步
surface /ˈsurface/ n. 表面；表层
further /ˈfurther/ adj. 更多的，更进一步的
*citizen /ˈcitizen/ n. 公民；市民
pride /pride/ n. 骄傲；可引以为豪的人（或物）
passage /ˈpassage/ n. 章节，乐段
by hand 手工
mathematics /ˌmathematics/ n. (= maths) 数学
scientist /ˈscientist/ n. 科学家
*radium /ˈradium/ n. 镭
laboratory /lab/ n. (= lab) 实验室
*professor /professor/ n. 教授
discovery /discovery/ n. 发现；发现物
unknown /unknown/ adj. 未知的；不出名的
widely /ˈwidely/ adv. 广泛地，普遍地
*hybrid /ˈhybrid/ adj. 杂交的
*title /ˈtitle/ n. 标题；职位；名称
*agriculture /ˈagriculture/ n. 农业
*hunger /ˈhunger/ n. 饥饿
happen to 碰巧
advantage /advantage/ n. 优势，有利条件
at present 现在，目前
*contribution /contribution/ n. 贡献
increase /increase/ vt. 增加
*production /production/ n. 生产；产量
development /development/ n. 发展


### Unit 3
robot /ˈrobot/ n. 机器人
post /post/ vt. <英>邮寄
= <美>mail
*explore /explore/ vt. 探索；探讨
*outer space n. 太空
brain /brain/ n. 大脑
whatever /whatever/ pron. 任何，一切事物
order /ˈorder/ vt. 订购
*suit /suit/ n. 套装
smoothly /ˈsmoothly/ adv. 平整地；顺利地
*iron /ˈiron/ vt. 熨烫
in general 总的来说；大体上
satisfy /ˈsatisfy/ vt. 满足，使…满意
need /need/ n. 需要的事物；欲望
*virus /ˈvirus/ n. 病毒
no longer 不再
properly /ˈproperly/ adv. 正确地，适当地
complete /complete/ adj. 完全的，彻底的
mess /mess/ n. 乱七八糟
lay /lay/ vt. 放，搁
store /store/ vt. 储藏，存储
coin /coin/ n. 硬币
bill /bill/ n. 账单
private /ˈprivate/ adj. 私人的
paper /ˈpaper/ n. 文件，证明
spread /spread/ vt. & vi. （使）散开；扩散
wheel /wheel/ n. 轮子，车轮
*pill /pill/ n. 药片；药丸
unsure /unsure/ adj. 不确定，没把握
*forgetful /forgetful/ adj. 健忘的
*stair /stair/ n. 楼梯
*battery /ˈbattery/ n. 电池
customer /ˈcustomer/ n. 顾客
hold /hold/ vi. （打电话时）等待，不挂断
through /through/ adv. （电话）接通
put through 给…接通（电话）
satisfied /ˈsatisfied/ adj. 满意的，满足的
be satisfied with 对…感到满意
first of all 首先
*quality /ˈquality/ n. 质量
up to standard 达到标准
completely /completely/ adv. 完全地
regret /regret/ vt. & vi. 后悔；遗憾
product /ˈproduct/ n. 产品，成果


### Unit 4
*Mars /Mars/ n. 火星
*helmet /ˈhelmet/ n. 头盔
*air tank /tank/ n. 氧气罐
dried food n. 干粮
*power pack /pack/ n. 电源包
sleeping bag n. 睡袋
*gravity /ˈgravity/ n. 重力
planet /ˈplanet/ n. 行星
*crowded /ˈcrowded/ adj. 拥挤的
polluted /polluted/ adj. 被污染的
rapid /ˈrapid/ adj. 快的，迅速的
increase /ˈincrease/ n. 增加
(all) over again 再；重新
passenger /ˈpassenger/ n. 乘客
at a/the speed of 以…的速度
uncomfortable /uncomfortable/ adj. 使人不舒服的；不舒适的
*oxygen /ˈoxygen/ n. 氧气
in the form of 以…的形式
tasty /ˈtasty/ adj. 味道好的
specially /ˈspecially/ adv. 专门地，特地
compare /compare/ vt. & vi. 比较
compare to/with 与…相比
*interplanetary /interplanetary/ adj. 行星间的
*network /ˈnetwork/ n. 网络
*challenging /ˈchallenging/ adj. 挑战性的
rapidly /ˈrapidly/ adv. 快地，迅速地
*aware /aware/ adj. 知道，意识到
circle /ˈcircle/ vi. & vt. 围绕；将…围起来
*distance /ˈdistance/ n. 距离；远处
possibility /possibility/ n. 可能性
*alien /ˈalien/ n. 外星人
doubt /doubt/ n. 疑惑，疑问
stranger /ˈstranger/ n. 外来者，陌生人
carry out 开展；执行
*percentage /percentage/ n. 百分率；百分数
*disadvantage /disadvantage/ n. 劣势，不利条件
risk /risk/ n. 风险，危险
after all 毕竟
*goods /goods/ n. [复]商品，货品
electronic /electronic/ adj. 电子的
*entertainment /entertainment/ n. 娱乐
`.replace(/\u200b/g, '').trim(),
};

const clean = (s: string) => s.trim();

const parseWords = (text: string, grade: string): Word[] => {
  const words: Word[] = [];
  const lines = text.split('\n');
  let currentUnit = 0;
  let globalIdCounter = 1;

  for (let line of lines) {
    line = line.trim();
    if (!line) continue;

    // 优化：支持 Unit 1 或 ## Unit 2 这种格式
    const unitMatch = line.match(/^#*\s*Unit\s+(\d+)/i);
    if (unitMatch) {
      currentUnit = parseInt(unitMatch[1]);
      continue;
    }

    const isStar = line.startsWith('*');
    const cleanLine = isStar ? line.substring(1).trim() : line;

    // 优先匹配包含 /phonetic/ 的词汇行
    const fullMatch = cleanLine.match(/^(.+?)\s*\/(.+?)\/\s*(.+?)\s+(.+)$/);
    if (fullMatch) {
      words.push({
        id: globalIdCounter++,
        english: clean(fullMatch[1]),
        phonetics: `/${clean(fullMatch[2])}/`,
        pos: clean(fullMatch[3]),
        chinese: clean(fullMatch[4]),
        unit: currentUnit,
        grade,
        isStar
      });
      continue;
    }

    // 处理特殊格式 BBQ abbr. 或其他无音标的词/短语
    const phraseMatch = cleanLine.match(/^([a-zA-Z\s\-']+(?:\([a-zA-Z\s\-']+\))?)\s+(.+)$/);
    if (phraseMatch) {
        let eng = clean(phraseMatch[1]);
        let pos = '';
        let chinese = clean(phraseMatch[2]);

        if (eng.includes(' abbr.')) {
            const parts = eng.split(' abbr.');
            eng = clean(parts[0]);
            pos = 'abbr. ' + clean(parts[1] || '');
        }

        words.push({
          id: globalIdCounter++,
          english: eng,
          phonetics: '',
          pos: pos,
          chinese: chinese,
          unit: currentUnit,
          grade,
          isStar
        });
    }
  }

  return words;
};

// 导出所有数据
export const wordsDB: Word[] = Object.keys(RAW_DATA_MAP).flatMap(grade => 
  parseWords(RAW_DATA_MAP[grade], grade)
);

// 获取支持的年级列表
export const getAvailableGrades = () => Object.keys(RAW_DATA_MAP).filter(grade => RAW_DATA_MAP[grade].length > 0);
