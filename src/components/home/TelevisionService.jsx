import client_television from "@/assets/images/client_television.png";

export default function TelevisionService() {
	return (
		<div>
			<div className="grid lg:grid-cols-2 grid-cols-1 gap-0 border-t-4 border-black">
				<div className="lg:border-r-4 border-r-0 border-black">
					<img
						src={client_television}
						className="w-full object-cover mx-auto"
						alt="ISIS_Internet_Television"
					/>
				</div>
				<div className="grid items-center lg:p-10 p-5">
					<div className="grid grid-cols-1 gap-5">
						<h1 className="family-unbounded lg:text-5xl text-4xl font-bold lg:leading-20 leading-10">
							TELEVISION <span className="text-green-500">IPTV</span>
						</h1>
						<p className="text-xl">
							¡Disfruta del mejor entretenimiento desde la comodidad de tu hogar con nuestro servicio de televisión por IPTV! Accede a una amplia variedad de canales, películas y series para todos los gustos y edades. Nuestro catálogo de películas y series se actualiza semanalmente para que siempre encuentres contenido nuevo que disfrutar. ¡Todo tu entretenimiento en un solo lugar!
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}