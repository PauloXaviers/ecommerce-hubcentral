import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import './AddressForm.scss';

const FIELD_LABEL_WIDTHS = [110, 85, 105, 130, 50, 55, 55];

const SkeletonAddressForm = () => {
  return (
    <Card className="tw:mx-10! tw:w-[90vw] tw:md:max-w-150" aria-hidden="true">
      <CardHeader>
        <CardTitle>
          <Skeleton width={90} height={22} />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="address-form-grid">
          {FIELD_LABEL_WIDTHS.map((labelWidth, index) => (
            <div key={index} className="tw:flex tw:w-full tw:flex-col tw:gap-2">
              <Skeleton width={labelWidth} height={14} />
              <Skeleton height={32} borderRadius={4} />
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="tw:flex-row">
        <Skeleton width={88} height={36} borderRadius={0} />
        <Skeleton width={72} height={36} borderRadius={0} />
      </CardFooter>
    </Card>
  );
};

export default SkeletonAddressForm;
