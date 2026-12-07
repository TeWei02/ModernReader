export default function Footer() {
  return (
    <footer
      className="py-10"
      style={{ background: 'var(--bg2)', borderTop: '1px solid var(--line2)', color: 'var(--fg)' }}
    >
      <div className="container mx-auto text-center px-6">
        {/* 品牌署名（規格書 §6） */}
        <div className="brand" style={{ justifyContent: 'center' }}>
          <span className="mark" aria-hidden="true" />
          <span>
            摩登科技 <small>Modern Tech</small>
          </span>
        </div>
        <p className="text-sm mt-3" style={{ color: 'var(--dim)' }}>
          讓每一次閱讀都有節奏：以 Cognitive Rhythm Alignment 打造多感官閱讀體驗
        </p>
        <p className="font-semibold mt-6">「AI 多感官智能閱讀器」專案</p>
        <p className="text-sm mt-2">呈報人：柯德瑋 (TE-WEI KO)</p>
        <p className="text-sm mt-2">南臺科技大學資訊工程系</p>
        <p className="text-xs mt-1" style={{ color: 'var(--dim2)' }}>2025年10月</p>
      </div>
    </footer>
  );
}
