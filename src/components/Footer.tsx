import { FooterV2 } from '@stagwell-marketing-cloud/smc-components'

const Footer = () => {
  // Additional footer links if needed (optional)
  // const links = [
  //   { key: 'custom-link', label: 'Custom Link', url: '/custom' },
  // ]

  return (
    <FooterV2
      variant="full"
      surface="primary"
      privacyPolicyLink="/privacy"
      termsOfUseLink="/terms"
    />
  )
}

export default Footer

