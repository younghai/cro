import { DeviceSegment, SourceSegment, LandingPageSegment, NewReturningSegment } from '../types';

interface SegmentsSectionProps {
  deviceSegments: DeviceSegment[];
  sourceSegments: SourceSegment[];
  landingPageSegments: LandingPageSegment[];
  newReturningSegments: NewReturningSegment[];
}

const getCellClass = (value: string): string => {
  if (value === '0%') return 'cell-red';
  const numValue = parseFloat(value.replace('%', ''));
  if (isNaN(numValue)) return '';
  if (numValue >= 50) return 'cell-green';
  if (numValue >= 30) return 'cell-orange';
  if (numValue > 0) return 'cell-red';
  return 'cell-red';
};

export const SegmentsSection = ({
  deviceSegments,
  sourceSegments,
  landingPageSegments,
  newReturningSegments
}: SegmentsSectionProps) => {
  return (
    <div className="segments-section">
      <h2>BY SEGMENTS</h2>

      <div className="segment-headers">
        <div className="segment-header-row">
          <div className="header-col"></div>
          <div className="header-col stage">Landing →<br/>Product View<br/><span className="target">(50-70% target)</span></div>
          <div className="header-col stage">PDP →<br/>Cart<br/><span className="target">(12-18% target)</span></div>
          <div className="header-col stage">Cart →<br/>Checkout<br/><span className="target">(40-60% target)</span></div>
          <div className="header-col stage">Checkout →<br/>Purchase<br/><span className="target">(45-60% target)</span></div>
          <div className="header-col">CVR</div>
          <div className="header-col">Users</div>
        </div>
      </div>

      <div className="segment-table">
        <h3>By device category</h3>
        <table>
          <tbody>
            {deviceSegments.map((segment) => (
              <tr key={segment.device}>
                <td className="label-col">{segment.device}</td>
                <td className={getCellClass(segment.landingToProductView)}>{segment.landingToProductView}</td>
                <td className={getCellClass(segment.pdpToCart)}>{segment.pdpToCart}</td>
                <td className={getCellClass(segment.cartToCheckout)}>{segment.cartToCheckout}</td>
                <td className={getCellClass(segment.checkoutToPurchase)}>{segment.checkoutToPurchase}</td>
                <td>{segment.usersToPurchases}</td>
                <td>{segment.users}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="segment-table">
        <h3>Source/medium</h3>
        <table>
          <tbody>
            {sourceSegments.map((segment, idx) => (
              <tr key={idx}>
                <td className="label-col">{segment.source}</td>
                <td className={getCellClass(segment.landingToProductView)}>{segment.landingToProductView}</td>
                <td className={getCellClass(segment.pdpToCart)}>{segment.pdpToCart}</td>
                <td className={getCellClass(segment.cartToCheckout)}>{segment.cartToCheckout}</td>
                <td className={getCellClass(segment.checkoutToPurchase)}>{segment.checkoutToPurchase}</td>
                <td>{segment.usersToPurchases}</td>
                <td>{segment.users}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="segment-table">
        <h3>Landing Page Category</h3>
        <table>
          <tbody>
            {landingPageSegments.map((segment) => (
              <tr key={segment.category}>
                <td className="label-col">{segment.category}</td>
                <td className={getCellClass(segment.landingToProductView)}>{segment.landingToProductView}</td>
                <td className={getCellClass(segment.pdpToCart)}>{segment.pdpToCart}</td>
                <td className={getCellClass(segment.cartToCheckout)}>{segment.cartToCheckout}</td>
                <td className={getCellClass(segment.checkoutToPurchase)}>{segment.checkoutToPurchase}</td>
                <td>{segment.usersToPurchases}</td>
                <td>{segment.users}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="segment-table">
        <h3>New/returning</h3>
        <table>
          <tbody>
            {newReturningSegments.map((segment) => (
              <tr key={segment.type}>
                <td className="label-col">{segment.type}</td>
                <td className={getCellClass(segment.landingToProductView)}>{segment.landingToProductView}</td>
                <td className={getCellClass(segment.pdpToCart)}>{segment.pdpToCart}</td>
                <td className={getCellClass(segment.cartToCheckout)}>{segment.cartToCheckout}</td>
                <td className={getCellClass(segment.checkoutToPurchase)}>{segment.checkoutToPurchase}</td>
                <td>{segment.usersToPurchases}</td>
                <td>{segment.users}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
