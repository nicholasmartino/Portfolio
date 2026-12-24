import { H2 } from '../components/Headings';
import { LocationIcon } from '../../assets/svg/LocationIcon';
import { EmailIcon } from '../../assets/svg/EmailIcon';

export const Contact = () => {
	return (
		<div className="mt-20 flex-col flex">
			<ContactRow
				icon={<LocationIcon fontSize="large" />}
				label="Location"
				value="Vancouver, British Columbia"
			/>
			<ContactRow
				icon={<EmailIcon fontSize="large" />}
				label="E-mail"
				value={
					<a href="mailto:nicholas.martino@hotmail.com">
						nicholas.martino@hotmail.com
					</a>
				}
			/>
		</div>
	);
};

interface ContactRowProps {
	icon: React.ReactNode;
	label: string;
	value: React.ReactNode;
}

const ContactRow = ({ icon, label, value }: ContactRowProps) => {
	return (
		<div className="flex flex-row">
			<div className="text-cyan-500 mt-10">{icon}</div>
			<div className="pl-5">
				<H2>{label}</H2>
				<p>{value}</p>
			</div>
		</div>
	);
};
