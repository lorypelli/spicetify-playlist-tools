import { Cover } from '../components/cover.js';

const LIKED_COVER = 'https://misc.scdn.co/liked-songs/liked-songs-64.jpg';

export async function showCurated(
    change: 'added' | 'removed',
    name: string,
    playlist?: string,
) {
    const images = playlist
        ? await Spicetify.Platform.PlaylistAPI.getMetadata(playlist)
              .then((metadata) => metadata.images)
              .catch(() => undefined)
        : [{ url: LIKED_COVER }];
    const message =
        Spicetify.Locale?.get(
            `web-player.aligned-curation.feedback.${change}`,
            name,
        ) || name;
    const { TextComponent, Snackbar } = Spicetify.ReactComponent;

    Spicetify.Snackbar.enqueueSnackbar(message, {
        variant: 'headless',
        children: (
            <Snackbar.wrapper>
                <Snackbar.simpleLayout
                    leading={
                        <span className="pt-snack">
                            <Cover images={images} />
                        </span>
                    }
                    center={
                        <TextComponent
                            variant="bodyMedium"
                            semanticColor="textBase"
                        >
                            {message}
                        </TextComponent>
                    }
                />
            </Snackbar.wrapper>
        ),
    });
}
