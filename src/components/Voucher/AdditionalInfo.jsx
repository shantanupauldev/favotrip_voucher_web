const AdditionalInfo = ({ additionalInfo = [] }) => {
  return (
    <section className="sm:mb-24 mb-36 bg-white border border-gray-200 rounded-lg overflow-hidden">
      <h2 className="text-[1.7rem] font-semibold text-gray-900 p-6 pb-4">
        Aanvullende informatie
      </h2>

      {additionalInfo.length ? (
        additionalInfo.map((item, index) => (
          <div
            key={item.id || index}
            className="grid grid-cols-1 sm:grid-cols-12 odd:bg-white even:bg-gray-100"
          >
            {/* LEFT COLUMN — 30% */}
            <div className="sm:col-span-3 text-[18px] p-4 font-semibold text-gray-900">
              {item.title}
            </div>

            {/* RIGHT COLUMN — 70% */}
            <div className="sm:col-span-9 p-4 text-gray-700 text-[18px] leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: item.description }} />
            </div>
          </div>
        ))
      ) : (
        <div className="p-6 text-gray-600">
          Geen aanvullende informatie beschikbaar.
        </div>
      )}
    </section>
  );
};

export default AdditionalInfo;
