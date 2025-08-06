import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './components/ui/collapsible';
import { ChevronDown, Heart, Brain, Shield, Smartphone, TestTube, Pill, Star, Check, Mail, Twitter, Instagram, Facebook } from 'lucide-react';
import './App.css';

// 画像のインポート
import heroBackground from './assets/hero_section_background.png';
import appScreenshot from './assets/app_screenshot.png';
import testKit from './assets/test_kit.jpg';
import supplement from './assets/supplement.jpg';

function App() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqData = [
    {
      question: "本当に医師に行かずにケアができますか？",
      answer: "医師の対面診療を補完する形でAIと専門スタッフがサポート。必要時は受診を推奨します。"
    },
    {
      question: "がん以外の疾患でも利用可能ですか？",
      answer: "がん、心疾患、自己免疫疾患、慢性疾患、倦怠感・不安など幅広く対応。"
    },
    {
      question: "AI分析の精度はどのくらいですか？",
      answer: "過去の医療データとリアルタイム記録を組み合わせた独自AIで、88％の精度を実現。"
    },
    {
      question: "個人情報や検査データの管理方法は？",
      answer: "GDPR・日本の個人情報保護法準拠の暗号化環境で厳格に管理。"
    },
    {
      question: "サプリが合わなかった場合は？",
      answer: "専門家による再評価とサプリ調整サイクルで最適化。合わない場合はサポートへご相談ください。"
    },
    {
      question: "解約やプラン変更は簡単ですか？",
      answer: "マイページから数クリックでいつでも解約・再登録が可能。"
    },
    {
      question: "無料プランだけでも十分ですか？",
      answer: "無料プランでも記録・可視化・一部AI分析が体験できますが、有料プランでより深い洞察とサポートをご利用いただけます。"
    }
  ];

  const testimonials = [
    {
      name: "田中さん（45歳）",
      comment: "Re:Lifeで自分の疲れや気分の波に気づき、AIからのケア提案を受けてから日々の不安が大きく減りました",
      rating: 5
    },
    {
      name: "佐藤さん（38歳）",
      comment: "必要なときにオンラインで専門家とつながり、『一人じゃない』安心感を得られました",
      rating: 5
    },
    {
      name: "山田さん（52歳）",
      comment: "検査結果に基づく最適化サプリで体調が整い、『これなら続けたい』と思えるようになりました",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ヒーローセクション */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBackground})` }}
        >
          <div className="absolute inset-0 bg-white/70"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient">
            「治った」は、終わりじゃない。
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-3xl mx-auto">
            がん・重病から回復した人の"人生の次章"を支えるAIケア「Re:Life」
          </p>
          <Button size="lg" className="text-lg px-8 py-4 smooth-transition hover-lift">
            無料ではじめる
          </Button>
        </div>
        
        {/* 固定CTAボタン */}
        <div className="fixed bottom-6 right-6 z-50">
          <Button size="lg" className="shadow-lg smooth-transition hover-lift">
            無料ではじめる
          </Button>
        </div>
      </section>

      {/* 課題提起＆共感セクション */}
      <section className="py-20 px-4 pastel-blue">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">こんなお悩みはありませんか？</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-lift smooth-transition">
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4">😔</div>
                <p className="text-lg">"異常なしと言われても、毎日がつらい"</p>
              </CardContent>
            </Card>
            <Card className="hover-lift smooth-transition">
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4">😰</div>
                <p className="text-lg">"治療が終わったのに、なぜ毎日こんなにつらいのか分からず、途方に暮れていました"</p>
              </CardContent>
            </Card>
            <Card className="hover-lift smooth-transition">
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4">😞</div>
                <p className="text-lg">"病院では'異常なし'と言われるだけで、周囲の理解も得られず孤独でした"</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Re:Lifeとは？セクション */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">Re:Lifeが提供する3つの価値</h2>
            <p className="text-xl text-muted-foreground">あなたの「人生の次章」を支える、3つの力</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-lift smooth-transition pastel-pink">
              <CardHeader className="text-center">
                <Brain className="w-16 h-16 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">気づく力</CardTitle>
              </CardHeader>
              <CardContent>
                <p>アプリでの体調・感情・睡眠の記録とAI分析により、自分の状態を客観視。</p>
              </CardContent>
            </Card>
            <Card className="hover-lift smooth-transition pastel-green">
              <CardHeader className="text-center">
                <Heart className="w-16 h-16 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">整える習慣</CardTitle>
              </CardHeader>
              <CardContent>
                <p>家庭用検査キットとAIで最適化されたサプリを定期配送し、自宅で無理なくケア。</p>
              </CardContent>
            </Card>
            <Card className="hover-lift smooth-transition pastel-blue">
              <CardHeader className="text-center">
                <Shield className="w-16 h-16 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">安心してつながる支援</CardTitle>
              </CardHeader>
              <CardContent>
                <p>医師・心理士・栄養士とのオンライン相談で、いつでも専門家アクセスを実現。</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* プロダクトの使い方セクション */}
      <section className="py-20 px-4 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">簡単3ステップで始められます</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative mb-8">
                <img src={appScreenshot} alt="アプリスクリーンショット" className="w-64 h-auto mx-auto rounded-lg shadow-lg hover-lift smooth-transition" />
                <Badge className="absolute -top-4 -left-4 text-lg px-4 py-2">STEP 1</Badge>
              </div>
              <h3 className="text-2xl font-bold mb-4">
                <Smartphone className="inline-block w-8 h-8 mr-2" />
                アプリで記録
              </h3>
              <p className="text-lg">体調、感情、睡眠、疲労などをアプリで簡単に記録。</p>
            </div>
            <div className="text-center">
              <div className="relative mb-8">
                <img src={testKit} alt="検査キット" className="w-64 h-auto mx-auto rounded-lg shadow-lg hover-lift smooth-transition" />
                <Badge className="absolute -top-4 -left-4 text-lg px-4 py-2">STEP 2</Badge>
              </div>
              <h3 className="text-2xl font-bold mb-4">
                <TestTube className="inline-block w-8 h-8 mr-2" />
                検査・AI分析
              </h3>
              <p className="text-lg">家庭用検査キットでデータを収集し、AIが不調パターンを分析。</p>
            </div>
            <div className="text-center">
              <div className="relative mb-8">
                <img src={supplement} alt="サプリメント" className="w-64 h-auto mx-auto rounded-lg shadow-lg hover-lift smooth-transition" />
                <Badge className="absolute -top-4 -left-4 text-lg px-4 py-2">STEP 3</Badge>
              </div>
              <h3 className="text-2xl font-bold mb-4">
                <Pill className="inline-block w-8 h-8 mr-2" />
                サプリ・相談を受ける
              </h3>
              <p className="text-lg">AI分析に基づき最適化されたサプリを配送、または専門家とのオンライン相談。</p>
            </div>
          </div>
        </div>
      </section>

      {/* ビジネスモデル・料金セクション */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">料金プラン</h2>
            <p className="text-xl text-muted-foreground">あなたに合ったプランをお選びください</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover-lift smooth-transition">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">ベーシックプラン</CardTitle>
                <CardDescription>まずは気軽に始めたい方に</CardDescription>
                <div className="text-4xl font-bold text-primary mt-4">¥5,500<span className="text-lg font-normal">/月</span></div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />アプリでの記録・可視化</li>
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />基本的なAI分析</li>
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />月1回の検査キット</li>
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />基本サプリ配送</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="hover-lift smooth-transition border-primary">
              <CardHeader className="text-center">
                <Badge className="mb-2">おすすめ</Badge>
                <CardTitle className="text-2xl">プレミアムプラン</CardTitle>
                <CardDescription>充実したサポートを受けたい方に</CardDescription>
                <div className="text-4xl font-bold text-primary mt-4">¥15,800<span className="text-lg font-normal">/月</span></div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />ベーシックプランの全機能</li>
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />詳細AI分析レポート</li>
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />最適化サプリ配送</li>
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />専門家オンライン相談</li>
                  <li className="flex items-center"><Check className="w-5 h-5 mr-2 text-green-500" />24時間サポート</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 利用者の声セクション */}
      <section className="py-20 px-4 pastel-green">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">利用者の声</h2>
            <p className="text-xl text-muted-foreground">Re:Lifeで変わった日常</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-lift smooth-transition">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-lg mb-4">"{testimonial.comment}"</p>
                  <p className="font-semibold text-primary">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQセクション */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">よくあるご質問</h2>
          </div>
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <Collapsible key={index} open={openFAQ === index} onOpenChange={() => toggleFAQ(index)}>
                <CollapsibleTrigger asChild>
                  <Card className="cursor-pointer hover-lift smooth-transition">
                    <CardContent className="p-6 flex justify-between items-center">
                      <h3 className="text-lg font-semibold">{faq.question}</h3>
                      <ChevronDown className={`w-5 h-5 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} />
                    </CardContent>
                  </Card>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <Card className="mt-2">
                    <CardContent className="p-6 pt-0">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </CardContent>
                  </Card>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>
      </section>

      {/* クロージングCTAセクション */}
      <section className="py-20 px-4 hero-gradient">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">今すぐはじめる</h2>
          <p className="text-xl mb-8">自分の体を整える第一歩を</p>
          <Button size="lg" className="text-lg px-8 py-4 smooth-transition hover-lift">
            無料ではじめる
          </Button>
        </div>
      </section>

      {/* フッター */}
      <footer className="py-12 px-4 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-gradient">Re:Life</h3>
              <p className="text-muted-foreground">「治った」は、終わりじゃない。</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">会社情報</h4>
              <p className="text-sm text-muted-foreground">Re:Life Technologies 株式会社</p>
              <p className="text-sm text-muted-foreground">info@relife.jp</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">リンク</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary smooth-transition">利用規約</a></li>
                <li><a href="#" className="hover:text-primary smooth-transition">プライバシーポリシー</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">SNS</h4>
              <div className="flex space-x-4">
                <Twitter className="w-6 h-6 text-muted-foreground hover:text-primary cursor-pointer smooth-transition" />
                <Instagram className="w-6 h-6 text-muted-foreground hover:text-primary cursor-pointer smooth-transition" />
                <Facebook className="w-6 h-6 text-muted-foreground hover:text-primary cursor-pointer smooth-transition" />
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Re:Life Technologies 株式会社. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
